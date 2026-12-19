#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TÜBİTAK 4008 Eksik Proje Tamamlama ve Senkronizasyon Betiği
==========================================================
4000.tubitak.gov.tr/4008 (güncel çağrı) ve 4000.tubitak.gov.tr/arsiv (geçmiş çağrılar)
sayfalarını tarayarak mevcut data/projects_215.json veri setindeki eksik ~72 projeyi
çeker, mevcut kodsuz kayıtların proje numaralarını ve doğrudan kart linklerini zenginleştirir,
aynı JSON/CSV şemasıyla sınıflandırır ve portal meta verisini (program_meta_2026.json) günceller.

Kullanım:
    pip install requests beautifulsoup4
    python fetch_missing_4008.py

Seçenekler:
    --dry-run        : Dosyaları üzerine yazmadan sadece test raporu üretir.
    --no-sync        : data/projects_215.json dosyasını değiştirmez, sadece projects_complete.json üretir.
    --max-pages 40   : Arşiv/liste için sayfa üst sınırı (varsayılan: 40).
    --delay 0.7      : İstekler arası bekleme süresi saniye (varsayılan: 0.7).
    --insecure       : Kurumsal/Windows SSL sertifika hatası olursa doğrulamayı kapatır.
"""

import argparse
import csv
import difflib
import json
import os
import re
import shutil
import sys
import time
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple
from urllib.parse import urljoin, urlencode, urlparse, parse_qs

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    print("HATA: Gerekli kütüphaneler eksik. Lütfen önce çalıştırın:")
    print("    pip install requests beautifulsoup4")
    sys.exit(1)

BASE_URL = "https://4000.tubitak.gov.tr"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7",
}

PROJECT_CODE_RE = re.compile(r"\b([123]2[2-7]B\d{3})\b", re.IGNORECASE)

TURKISH_CITIES = [
    "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara",
    "Antalya", "Ardahan", "Artvin", "Aydın", "Balıkesir", "Bartın", "Batman",
    "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa",
    "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne",
    "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun",
    "Gümüşhane", "Hakkâri", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
    "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri",
    "Kırıkkale", "Kırklareli", "Kırşehir", "Kilis", "Kocaeli", "Konya", "Kütahya",
    "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir", "Niğde",
    "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas",
    "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak",
    "Van", "Yalova", "Yozgat", "Zonguldak"
]

REGION_MAP = {
    # Marmara
    "İstanbul": "Marmara", "Bursa": "Marmara", "Kocaeli": "Marmara", "Sakarya": "Marmara",
    "Çanakkale": "Marmara", "Balıkesir": "Marmara", "Edirne": "Marmara", "Tekirdağ": "Marmara",
    "Yalova": "Marmara", "Kırklareli": "Marmara", "Bilecik": "Marmara",
    # Karadeniz
    "Samsun": "Karadeniz", "Trabzon": "Karadeniz", "Amasya": "Karadeniz", "Kastamonu": "Karadeniz",
    "Artvin": "Karadeniz", "Bolu": "Karadeniz", "Bartın": "Karadeniz", "Zonguldak": "Karadeniz",
    "Tokat": "Karadeniz", "Giresun": "Karadeniz", "Ordu": "Karadeniz", "Rize": "Karadeniz",
    "Sinop": "Karadeniz", "Çorum": "Karadeniz", "Düzce": "Karadeniz", "Karabük": "Karadeniz",
    "Gümüşhane": "Karadeniz", "Bayburt": "Karadeniz",
    # Ege
    "İzmir": "Ege", "Manisa": "Ege", "Denizli": "Ege", "Aydın": "Ege",
    "Kütahya": "Ege", "Muğla": "Ege", "Uşak": "Ege", "Afyonkarahisar": "Ege",
    # Akdeniz
    "Mersin": "Akdeniz", "Antalya": "Akdeniz", "Hatay": "Akdeniz", "Isparta": "Akdeniz",
    "Kahramanmaraş": "Akdeniz", "Adana": "Akdeniz", "Burdur": "Akdeniz", "Osmaniye": "Akdeniz",
    # İç Anadolu
    "Eskişehir": "İç Anadolu", "Ankara": "İç Anadolu", "Konya": "İç Anadolu", "Sivas": "İç Anadolu",
    "Kayseri": "İç Anadolu", "Karaman": "İç Anadolu", "Yozgat": "İç Anadolu", "Kırıkkale": "İç Anadolu",
    "Niğde": "İç Anadolu", "Aksaray": "İç Anadolu", "Çankırı": "İç Anadolu", "Kırşehir": "İç Anadolu",
    "Nevşehir": "İç Anadolu",
    # Doğu Anadolu
    "Elazığ": "Doğu Anadolu", "Van": "Doğu Anadolu", "Erzurum": "Doğu Anadolu", "Iğdır": "Doğu Anadolu",
    "Ardahan": "Doğu Anadolu", "Hakkâri": "Doğu Anadolu", "Muş": "Doğu Anadolu", "Ağrı": "Doğu Anadolu",
    "Bingöl": "Doğu Anadolu", "Bitlis": "Doğu Anadolu", "Erzincan": "Doğu Anadolu", "Kars": "Doğu Anadolu",
    "Malatya": "Doğu Anadolu", "Tunceli": "Doğu Anadolu",
    # Güneydoğu Anadolu
    "Gaziantep": "Güneydoğu Anadolu", "Şanlıurfa": "Güneydoğu Anadolu", "Adıyaman": "Güneydoğu Anadolu",
    "Mardin": "Güneydoğu Anadolu", "Siirt": "Güneydoğu Anadolu", "Batman": "Güneydoğu Anadolu",
    "Diyarbakır": "Güneydoğu Anadolu", "Kilis": "Güneydoğu Anadolu", "Şırnak": "Güneydoğu Anadolu",
}

SERIES_RULES = [
    ("Doğada Mavi Adımlar", "Doğada Mavi Adımlar (I–IV)"),
    ("Dikkatinizden Kaçmasın", "Dikkatinizden Kaçmasın (1–3)"),
    ("Engelsiz Bilim Kampı", "Engelsiz Bilim Kampı (I–II)"),
    ("Olmazsam Olmaz", "Olmazsam Olmaz (I–II)"),
    ("STEM İle Engelleri Aşıyoruz", "STEM İle Engelleri Aşıyoruz (1–2)"),
    ("Fark Et, Uygula, Geliştir", "ÖÖG: Fark Et, Uygula, Geliştir (1–2)"),
    ("Doğada Hepimiz Aynıyız", "Doğada Hepimiz Aynıyız (1–2)"),
    ("Toplum Arasında Bir Köprü: Tiyatro", "Toplum Arasında Bir Köprü: Tiyatro (1–2)"),
    ("Zorlukları Fırsata Çevir Problemleri Çöz", "Zorlukları Fırsata Çevir Problemleri Çöz (1–2)"),
    ("Hayallerine Sınır Yok", "Hayallerine Sınır Yok (1–2)"),
    ("Engelsiz Yaşam İçin Doğa Yolculuğu", "Engelsiz Yaşam İçin Doğa Yolculuğu (1–2)"),
    ("Güçlükleri Aşma Yolunda Sosyal Keşif", "Güçlükleri Aşma Yolunda Sosyal Keşif (1–2)"),
    ("Tarım Alanında", "Tarım Alanında İş Kültürü (1–2)"),
    ("Özel Öğrenciler Doğanın Kucağında", "Özel Öğrenciler Doğanın Kucağında (1–2)"),
    ("Dijital İz'imin Farkındayım", "Dijital İz'imin Farkındayım (2.0)"),
]


def tr_lower(text: str) -> str:
    """Türkçe İ/I harflerini bozmadan küçük harfe çevirir."""
    if not text:
        return ""
    return text.replace("İ", "i").replace("I", "ı").lower()


def normalize_title(text: str) -> str:
    t = tr_lower(text or "")
    t = re.sub(r"[^\w\sçğıöşü]", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def clean_whitespace(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "")).strip()


def infer_call_from_code(code: Optional[str], fallback_text: str = "") -> Tuple[str, int]:
    """Proje kodunun ilk 4 karakterine göre çağrı dönemini güvenilir biçimde çıkarır."""
    if code:
        c = code.upper()
        if c.startswith(("122B", "222B")):
            return ("1. Çağrı (2022/1)", 2022)
        if c.startswith(("124B", "223B")):
            return ("2. Çağrı (2023/1)", 2023)
        if c.startswith(("125B", "224B")):
            return ("3. Çağrı (2024/1)", 2024)
        if c.startswith(("126B", "325B", "225B")):
            return ("4. Çağrı (2025/1)", 2025)
        if c.startswith(("127B", "326B", "226B")):
            return ("5. Çağrı (2026/1)", 2026)

    low = tr_lower(fallback_text)
    if "2027" in low:
        return ("5. Çağrı (2026/1)", 2026)
    if "2026" in low:
        return ("4. Çağrı (2025/1)", 2025)
    if "2025" in low:
        return ("3. Çağrı (2024/1)", 2024)
    if "2024" in low:
        return ("2. Çağrı (2023/1)", 2023)
    if "2022" in low or "2023" in low:
        return ("1. Çağrı (2022/1)", 2022)
    return ("4. Çağrı (2025/1)", 2025)


def extract_city(text: str) -> str:
    if not text:
        return "Belirtilmemiş"
    low = tr_lower(text)
    for city in TURKISH_CITIES:
        c_low = tr_lower(city)
        if re.search(rf"(?<![a-zçğıöşü]){re.escape(c_low)}(?![a-zçğıöşü])", low):
            return "Hakkâri" if city == "Hakkari" else city
    return "Belirtilmemiş"


def classify_institution_type(inst: str) -> str:
    """Türkçe büyük/küçük harf uyumlu kurum türü sınıflandırıcısı."""
    il = tr_lower(inst)
    head = il.split("(")[0]

    if "belediyesi" in head and not any(u in head for u in ["ü.", "üniversite"]):
        return "Belediye"
    if any(k in head for k in ["il mem", "ilçe mem", "milli eğitim", "millî eğitim", "meb "]):
        return "MEB (İl/İlçe MEM)"
    if "bilsem" in head or "bilim ve sanat merkezi" in head:
        return "BİLSEM"
    if "ram" in re.findall(r"\b\w+\b", head) or "rehberlik ve araştırma" in head:
        return "RAM"
    if any(k in head for k in ["bilim merkezi", "keşif kampüsü", "stem yapay zekâ merkezi", "stem merkezi"]):
        return "Bilim Merkezi"
    if any(k in head for k in ["okulu", "anaokulu", "iho", "ortaokulları", "ilkokulları", "sınıfları", "lisesi", "merkezleri", "devlet okulları"]):
        return "Özel Eğitim / Resmî Okul"
    if any(k in head for k in ["ü.", "üniversite", "fakülte", "yüksekokul", "enstitü", "myo"]):
        return "Üniversite"
    if any(k in il for k in ["halk eğitimi", "tarım ve orman", "vakfı", "tsçv", "bakanlığı", "valiliği", "kaymakamlığı"]):
        return "Kamu Kurumu / HEM / Vakıf"
    if any(k in il for k in ["ü.", "üniversite"]):
        return "Üniversite"
    if "belediyesi" in il:
        return "Belediye"
    return "Belirtilmemiş / Portal Kaydı"


def classify_record(
    call_label: str,
    year: int,
    code: Optional[str],
    title: str,
    inst: str,
    city: str,
    summary: str,
    urls: List[Dict[str, str]],
) -> Dict[str, Any]:
    """projects_215.json ile %100 uyumlu nesne üretir."""
    txt = tr_lower(f"{title} {inst} {summary}")
    title_low = tr_lower(title)
    summary_low = tr_lower(summary)

    # 1. AI detection (strict — OPUS H10 uyumlu)
    ai_keywords = [
        "yapay zekâ", "yapay zeka", "chatgpt", "elevenlabs",
        "machine learning", "teachable machine", "scratch for machine",
        "üretken yapay", "derin öğrenme", "makine öğrenmesi",
    ]
    is_ai = any(k in txt for k in ai_keywords)
    if code and code.upper() == "124B460":
        is_ai = False  # Kurum adında YZ geçiyor ama proje bahçe terapisi

    ai_role = None
    if is_ai:
        if any(k in txt for k in ["öğretmen", "eğitici", "ebeveyn", "anne", "aile temelli sosyal öykü"]):
            ai_role = "Öğretmen / Ebeveyn İçin YZ Destekli Materyal ve Öğretim Tasarımı"
        elif any(k in txt for k in ["sanat", "çizim", "masal", "tasarım atölyesi", "sergi"]):
            ai_role = "YZ Destekli Sanat, Masal ve Yaratıcı Üretim"
        else:
            ai_role = "Doğrudan ÖG Birey / Aile İçin Erişilebilir YZ Kullanımı"

    # 2. Themes
    themes: List[str] = []
    if is_ai:
        themes.append("Yapay Zekâ Merkezli")
    if any(k in txt for k in ["doğa", "ekoterapi", "bahçe", "tarım", "iklim", "çevre", "ekolojik", "orman", "kuş", "kuraklık", "arı", "toprağ", "denizlerin", "hortikültürel", "yeşil"]):
        themes.append("Doğa, Ekoterapi, Tarım & İklim")
    if any(k in txt for k in ["stem", "steam", "fetemm", "stream", "kodlama", "robot", "lego", "3d", "sanal gerçeklik", "vr", "nfc", "piaf", "tinkercad", "bilim merkezi", "bilim kampı", "fen deney", "fen süreç", "matematik", "astronomi", "gökyüzü", "algoritma", "dijital oyun", "mobil uygulama", "gokid", "dokunsal", "teknoloji", "bilişim"]):
        themes.append("STEM/STEAM, Yardımcı Teknoloji & Dijital Erişilebilirlik")
    if any(k in txt for k in ["sanat", "drama", "tiyatro", "müzik", "arkeoloji", "çömlek", "ebru", "mozaik", "masal", "bibliyoterapi", "kitap", "hikâye", "hikaye", "öykü", "tuval", "kültür", "tarihin"]):
        themes.append("Sanat, Drama, Tiyatro & Kültürel Miras")
    if any(k in txt for k in ["bağımsız yaşam", "istihdam", "meslek", "kariyer", "iş kültürü", "iş yaşam", "çalışma yaşam", "finansal", "kent ", "şehir", "uygulama evi", "öz bakım", "günlük yaşam", "yaşam beceri", "mutfak", "şef", "girişimcilik", "hak arama", "yaşam kalitesi"]):
        themes.append("Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme")
    if any(k in txt for k in ["ebeveyn", "aile", "anne", "vasi", "öğretmen", "eğitici", "mentörlük", "akran", "kardeş", "kaynaştırma", "hizmet kalitesi", "olumlu davranışsal", "ögep", "özgü", "fark et"]):
        themes.append("Öğretmen, Aile/Vasi & Akran Ekosistemi")
    if any(k in txt for k in ["sağlık", "kanser", "ağız", "diş", "beslenme", "protein", "pulmoner", "solunum", "postür", "kekemelik", "telerehabilitasyon", "ergoterapi", "duyu bütünleme", "egzersiz", "spor", "fiziksel aktivite", "alzheimer", "kognitif", "angelman", "hayvan destekli"]):
        themes.append("Sağlık, Rehabilitasyon, Beslenme & Spor")
    if any(k in txt for k in ["deprem", "sarsıntı", "mahremiyet", "istismar", "beden güvenliği", "tehlike", "dijital güvenlik", "dijital vatandaşlık", "dijital iz", "akran zorbalığı", "güvenlik", "siber", "afet"]):
        themes.append("Afet, Koruyucu Güvenlik, Mahremiyet & Dijital Güvenlik")
    if not themes:
        themes.append("Genel Kapsayıcı Bilim & Toplumsal Katılım")

    # 3. Official Call Area
    if any(k in txt for k in ["kanser", "ağız sağlığı", "diş hekim", "telerehabilitasyon", "alzheimer", "kognitif", "ergoterapi", "pulmoner", "solunum", "postür", "beslenme", "protein", "kekemelik", "angelman", "sağlık evde", "fiziksel aktivite", "egzersiz", "beden güvenliği"]):
        call_area = "Tıbbi Bilimler"
    elif any(k in txt for k in ["tarım", "bahçe", "hortikültürel", "toprağ", "fide", "arıların", "göz aşısı"]):
        call_area = "Tarımsal Bilimler"
    elif is_ai or any(k in txt for k in ["stem", "steam", "stream", "kodlama", "robot", "3d", "nfc", "vr", "sanal gerçeklik", "mobil uygulama", "teknoloji", "dijital", "algoritma", "mühendislik", "tinkercad"]):
        call_area = "Mühendislik ve Teknoloji İçerikli Uygulamalı Bilimler"
    elif any(k in txt for k in ["doğa", "iklim", "ekolojik", "ekoterapi", "denizlerin", "astronomi", "gökyüzü", "fen ", "matematik", "biyoloji", "jeoloji", "kuraklık", "bilim kampı", "bilimi yaşıyorum", "bilim atölye", "bilimle"]):
        call_area = "Doğa Bilimleri"
    else:
        call_area = "Sosyal ve Beşeri Bilimler"

    # 4. Disability Groups
    disabilities: List[str] = []
    if any(k in txt for k in ["zihin", "zihinsel", "down sendromu"]):
        disabilities.append("Zihin Yetersizliği")
    if any(k in txt for k in ["otizm", "osb", "nöroçeşitlilik"]):
        disabilities.append("Otizm Spektrum Bozukluğu (OSB)")
    if any(k in txt for k in ["öğrenme güçlüğü", "öög", "disleksi", "diskalkuli", "disgrafi", "okuma güçlüğü"]):
        disabilities.append("Özel Öğrenme Güçlüğü (ÖÖG)")
    if any(k in txt for k in ["dehb", "dikkat eksikliği"]):
        disabilities.append("DEHB")
    if any(k in txt for k in ["görme", "görmeyen", "az gören", "braille", "piaf"]):
        disabilities.append("Görme Yetersizliği")
    if any(k in txt for k in ["işitme", "işaret dili"]):
        disabilities.append("İşitme Yetersizliği")
    if any(k in txt for k in ["fiziksel yetersiz", "fiziksel engelli", "bedensel engelli", "serebral palsi", "spastik", "ortopedik"]):
        disabilities.append("Fiziksel Yetersizlik")
    if any(k in txt for k in ["kekemelik", "dil ve konuşma", "dil-konuşma", "konuşma bozukluğu"]):
        disabilities.append("Dil ve Konuşma Bozukluğu")
    if any(k in txt for k in ["duygu-davranış", "duygu/davranış", "duygu ve davranış"]):
        disabilities.append("Duygu ve Davranış Bozukluğu")
    if any(k in txt for k in ["çoklu yetersiz", "angelman", "msud", "üre döngüsü", "pulmoner hipertansiyon", "nadir hastalık"]):
        disabilities.append("Çoklu / Nadir Yetersizlik & Hastalıklar")
    if any(k in txt for k in ["alzheimer", "yaşlı birey", "kognitif yetersiz", "demans"]):
        disabilities.append("Yaşlılık / Kognitif Yetersizlik")
    if not disabilities:
        disabilities.append("Genel / Çoklu Özel Gereksinim")

    # 5. Stakeholders
    stakeholders: List[str] = []
    if any(k in txt for k in ["öğrenci", "çocuk", "birey", "genç", "yetişkin", "kadın", "hasta", "çalışan", "kaşif", "mucit"]):
        pure_adult_prof = any(k in title_low for k in [
            "öğretmenlerinin", "öğretmenlerine", "öğretmenler için", "öğretmen adaylarının",
            "ebeveynlerde", "ebeveynlere", "ebeveyn okulu", "güçlü anne", "ebeveyn eğitim programı"
        ])
        if not pure_adult_prof or any(k in summary_low for k in ["ve öğrenci", "çocuk ve ebeveyn", "öğrenciye", "öğrencilerle", "bireylere", "yetişkine", "çocuğa"]):
            stakeholders.append("Özel Gereksinimli Bireyler")
    if any(k in txt for k in ["ebeveyn", "aile", "anne", "veli", "vasi", "bakım veren", "yakınlarına"]):
        stakeholders.append("Ebeveyn / Vasi / Bakım Veren")
    if any(k in txt for k in ["öğretmenine", "öğretmenlere", "öğretmenleri", "öğretmenler ", "eğitici eğitimi", "sınıf öğretmeni", "özel eğitim öğretmeni"]):
        stakeholders.append("Öğretmenler")
    if any(k in txt for k in ["öğretmen adayı", "öğretmen aday", "üniversiteli", "lisans öğrencisi", "fakültesi öğrencilerine"]):
        stakeholders.append("Öğretmen Adayları / Üniversite Öğrencileri")
    if any(k in txt for k in ["hizmet sunan", "profesyonel", "işveren", "şehir plancı", "mimar", "kamu çalışan"]):
        stakeholders.append("Profesyoneller / Kamu & İşveren")
    if any(k in txt for k in ["akran", "kardeş", "tersine kaynaştırma"]):
        stakeholders.append("Tipik Gelişen Akranlar / Kardeşler")
    if not stakeholders:
        stakeholders.append("Özel Gereksinimli Bireyler")

    only_og_bonus = (stakeholders == ["Özel Gereksinimli Bireyler"])

    if "Ebeveyn / Vasi / Bakım Veren" in stakeholders:
        family_model = "ÖG Birey + Ebeveyn/Vasi Birlikte" if "Özel Gereksinimli Bireyler" in stakeholders else "Doğrudan Ebeveyn/Aile Odaklı"
    else:
        family_model = "Aile Katılımı Yok / Dolaylı"

    # 6. Implementation methods
    methods: List[str] = []
    if is_ai:
        methods.append("Yapay Zekâ Uygulamaları / Üretken YZ")
    if any(k in txt for k in ["doğa", "orman", "bahçe", "tarım", "saha", "gezi", "tabiat", "arboretum", "kuş", "kazı", "ekoterapi", "hortikültürel"]):
        methods.append("Doğa Gözlemi, Ekoterapi & Saha Gezisi")
    if any(k in txt for k in ["stem", "steam", "stream", "kodlama", "robot", "lego", "algoritma", "mühendislik", "deney", "tga", "astronomi"]):
        methods.append("STEM/STEAM, Deney & Mühendislik Tasarımı")
    if any(k in txt for k in ["3d", "vr", "sanal gerçeklik", "nfc", "piaf", "dokunsal", "braille", "mobil uygulama", "web 2.0", "dijital öykü", "dijital hikâye", "animasyon", "qr", "ekran okuyucu"]):
        methods.append("Yardımcı Teknoloji, 3D/VR, NFC & Dijital Materyal")
    if any(k in txt for k in ["drama", "tiyatro", "sanat", "müzik", "ebru", "seramik", "çömlek", "masal", "bibliyoterapi", "sergi", "mozaik", "tuval"]):
        methods.append("Yaratıcı Drama, Tiyatro, Sanat & Masal")
    if any(k in txt for k in ["oyun", "oyunlaştırma", "zekâ oyunları", "turnuva", "istasyon"]):
        methods.append("Eğitsel Oyun, Oyunlaştırma & İstasyon")
    if any(k in txt for k in ["staj", "iş yeri", "işbaşı", "uygulama evi", "mutfak", "simülasyon", "iş görüşmesi", "navigasyon", "rota", "piktogram"]):
        methods.append("Gerçek Yaşam Simülasyonu, Uygulama Evi & İşbaşı Staj")
    if any(k in txt for k in ["akran", "kardeş", "tersine kaynaştırma", "mentörlük"]):
        methods.append("Akran Aracılı / Tersine Kaynaştırma / Mentörlük")
    if any(k in txt for k in ["terapi", "bdt", "ergoterapi", "duyu bütünleme", "dir ", "mindfulness", "yoga", "egzersiz", "spor", "pecs", "cra ", "telerehabilitasyon", "psikodrama"]):
        methods.append("Klinik / Terapötik Müdahale & Spor/Hareket")
    if not methods:
        methods.append("Etkileşimli Uygulama Atölyesi")

    specific_dis = [d for d in disabilities if d != "Genel / Çoklu Özel Gereksinim"]
    if len(specific_dis) >= 2:
        group_structure = "Çoklu Engel Grubu (Paralel/Karma)"
    elif len(specific_dis) == 1:
        group_structure = "Tek Engel Grubu Odaklı"
    else:
        group_structure = "Genel / Karma Özel Gereksinim"

    series_name = None
    for needle, sname in SERIES_RULES:
        if tr_lower(needle) in title_low:
            series_name = sname
            break

    # Similarity score to user's AI + Independent Living project
    sim_score = 0
    sim_reasons: List[str] = []
    if is_ai:
        sim_score += 3
        sim_reasons.append("YZ merkezli tasarım")
    if "Bağımsız Yaşam, İstihdam, Kent & Finansal Güçlenme" in themes:
        sim_score += 2
        sim_reasons.append("Bağımsız yaşam / günlük yaşam becerisi")
    if any(d in disabilities for d in ["Görme Yetersizliği", "İşitme Yetersizliği", "Otizm Spektrum Bozukluğu (OSB)", "Zihin Yetersizliği"]):
        sim_score += 1
    if any(k in txt for k in ["dijital güvenlik", "dijital vatandaşlık", "mobil uygulama", "gokid", "uygulama evi", "piktogram", "navigasyon", "ekran okuyucu", "braille", "işaret dili"]):
        sim_score += 2
        sim_reasons.append("Erişilebilirlik / yardımcı teknoloji / dijital güvenlik")

    if is_ai or sim_score >= 5:
        similarity = "Yüksek (Doğrudan Referans & Farklılaşma)"
    elif sim_score >= 3:
        similarity = "Orta (Yöntem / Hedef Kitle İlhamı)"
    else:
        similarity = "Düşük (Genel Ekosistem)"

    return {
        "call_period": call_label,
        "call_year": year,
        "project_code": code.upper() if code else None,
        "title": clean_whitespace(title),
        "lead_and_institution": clean_whitespace(inst) or "TÜBİTAK 4008 Portal Kaydı",
        "institution_type": classify_institution_type(inst),
        "city": city,
        "region": REGION_MAP.get(city, "Belirtilmemiş / Türkiye Geneli"),
        "call_area": call_area,
        "themes": themes,
        "is_ai_focused": is_ai,
        "ai_role": ai_role,
        "disability_groups": disabilities,
        "group_structure": group_structure,
        "stakeholders": stakeholders,
        "only_special_needs_bonus_potential": only_og_bonus,
        "family_model": family_model,
        "implementation_methods": methods,
        "summary_and_outputs": clean_whitespace(summary),
        "is_recurring_series": series_name is not None,
        "series_name": series_name,
        "has_academic_publication": False,
        "publication_note": None,
        "similarity_to_my_project": similarity,
        "similarity_reasons": sim_reasons,
        "urls": urls,
    }


def fetch_html(session: requests.Session, url: str, verify_ssl: bool = True, retries: int = 3) -> Optional[str]:
    for attempt in range(1, retries + 1):
        try:
            resp = session.get(url, headers=HEADERS, timeout=25, verify=verify_ssl)
            if resp.status_code == 200:
                resp.encoding = resp.apparent_encoding or "utf-8"
                return resp.text
            print(f"  [UYARI] HTTP {resp.status_code} -> {url}")
        except requests.RequestException as exc:
            print(f"  [UYARI] Deneme {attempt}/{retries} başarısız ({url}): {exc}")
            time.sleep(1.5 * attempt)
    return None


def extract_4008_links_from_listing(html: str) -> List[Tuple[str, str]]:
    """
    Liste veya arşiv HTML'inden /4008/<kod> proje kartı linklerini çıkarır.
    Dönüş: [(project_code_upper, full_url), ...]
    """
    soup = BeautifulSoup(html, "html.parser")
    found: List[Tuple[str, str]] = []
    seen: Set[str] = set()

    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        m = re.search(r"/4008/([123]2[2-7]b\d{3})\b", href, re.IGNORECASE)
        if m:
            code = m.group(1).upper()
            full_url = urljoin(BASE_URL, f"/4008/{code.lower()}")
            if code not in seen:
                seen.add(code)
                found.append((code, full_url))
    return found


def discover_archive_4008_filter(html: str) -> Dict[str, str]:
    """
    /arsiv sayfasındaki Drupal formunu okuyarak 4008 programının
    gerçek sorgu parametresi adını ve değerini otomatik bulur.
    """
    soup = BeautifulSoup(html, "html.parser")
    params: Dict[str, str] = {}
    for form in soup.find_all("form"):
        for select in form.find_all("select"):
            name = select.get("name")
            if not name:
                continue
            for opt in select.find_all("option"):
                text = clean_whitespace(opt.get_text())
                val = opt.get("value", "")
                if "4008" in text and val:
                    params[name] = val
                    return params
    # Bilinen Drupal varsayılan yedeği
    return {"destek_programi": "9"}


def crawl_listing_pages(
    session: requests.Session,
    base_path: str,
    base_params: Dict[str, str],
    max_pages: int,
    delay: float,
    verify_ssl: bool,
    label: str,
) -> Dict[str, str]:
    """Sayfalamalı liste üzerinden tüm /4008/<kod> adreslerini toplar."""
    collected: Dict[str, str] = {}
    empty_streak = 0
    detected_last_page: Optional[int] = None

    for page in range(max_pages):
        if detected_last_page is not None and page > detected_last_page:
            break

        q = dict(base_params)
        q["page"] = str(page)
        url = f"{BASE_URL}{base_path}?{urlencode(q)}"
        html = fetch_html(session, url, verify_ssl=verify_ssl)
        if not html:
            empty_streak += 1
            if empty_streak >= 2:
                break
            continue

        soup = BeautifulSoup(html, "html.parser")
        links = extract_4008_links_from_listing(html)
        new_in_page = 0
        for code, link in links:
            if code not in collected:
                collected[code] = link
                new_in_page += 1

        # Gerçek toplam sayfa sayısını pager metninden veya linklerinden tespit et
        pager_info = soup.select_one(".pager-info")
        if pager_info:
            pm = re.search(r"Sayfa\s+\d+\s*/\s*(\d+)", pager_info.get_text(" ", strip=True), re.IGNORECASE)
            if pm:
                total_p = int(pm.group(1))
                detected_last_page = max(detected_last_page or 0, total_p - 1)
        for a in soup.select(".pager a[href], nav[aria-label*='Sayfa'] a[href], .pagination a[href]"):
            qs = parse_qs(urlparse(a["href"]).query)
            if "page" in qs and qs["page"][0].isdigit():
                pg_idx = int(qs["page"][0])
                detected_last_page = max(detected_last_page or 0, pg_idx)

        total_str = f"/{detected_last_page + 1}" if detected_last_page is not None else ""
        print(f"[{label}] Sayfa {page + 1:02d}{total_str}: {len(links)} kart bulundu, {new_in_page} yeni (Toplam: {len(collected)})")

        has_next = bool(
            soup.select_one("li.pager__item--next a, a[rel='next']")
            or (detected_last_page is not None and page < detected_last_page)
        )

        if len(links) == 0:
            if not has_next:
                break
            empty_streak += 1
            if empty_streak >= 5:
                break
        else:
            empty_streak = 0
            if new_in_page == 0 and page > 0 and not has_next:
                break

        time.sleep(delay)

    return collected


def parse_project_detail_page(code: str, url: str, html: str) -> Dict[str, Any]:
    """Tekil /4008/<code> Drupal proje kartından tüm alanları ayrıştırır."""
    soup = BeautifulSoup(html, "html.parser")

    # Başlık
    title = ""
    for sel in ["h1.page-title", "h1.title", "main h1", "article h1", "article h2", "h1"]:
        el = soup.select_one(sel)
        if el:
            cand = clean_whitespace(el.get_text())
            if cand and tr_lower(cand) not in ["4008", "tübitak", "projeler", "arşiv"]:
                title = cand
                break
    if not title and soup.title:
        title = clean_whitespace(soup.title.get_text().split("|")[0])

    # Ana içerik gövdesi
    main = soup.select_one("main, article, .region-content, #content") or soup
    fields: Dict[str, str] = {}

    # Drupal .project-fact (4000.tubitak.gov.tr güncel kart şablonu)
    for fact in soup.select(".project-fact"):
        lbl_el = fact.find("span")
        val_el = fact.find("strong")
        if lbl_el and val_el:
            k = tr_lower(clean_whitespace(lbl_el.get_text())).rstrip(":")
            v = clean_whitespace(val_el.get_text(" ", strip=True))
            if k and v:
                fields[k] = v

    # Drupal .field__label + .field__item veya tablo satırlarını oku
    for field_div in main.select(".field"):
        lbl_el = field_div.select_one(".field__label")
        val_els = field_div.select(".field__item")
        if lbl_el and val_els:
            k = tr_lower(clean_whitespace(lbl_el.get_text())).rstrip(":")
            v = clean_whitespace(" ".join(x.get_text(" ", strip=True) for x in val_els))
            if k and v and k not in fields:
                fields[k] = v

    for tr in main.select("tr"):
        cells = tr.find_all(["th", "td"])
        if len(cells) >= 2:
            k = tr_lower(clean_whitespace(cells[0].get_text())).rstrip(":")
            v = clean_whitespace(cells[1].get_text(" ", strip=True))
            if k and v and k not in fields:
                fields[k] = v

    # Etiketli metinlerden alanları çıkar
    def pick_field(keywords: List[str]) -> str:
        for k, v in fields.items():
            if any(kw in k for kw in keywords):
                return v
        return ""

    # Proje ekibi tablosundan gerçek yürütücü adını çek
    lead = pick_field(["proje yürütücüsü"])
    if not lead:
        for strong_el in soup.find_all("strong"):
            if tr_lower(clean_whitespace(strong_el.get_text())) == "yürütücü":
                row = strong_el.find_parent("div", class_="row")
                if row:
                    cols = row.find_all("div", recursive=False)
                    if len(cols) >= 2:
                        cand_lead = clean_whitespace(cols[1].get_text(" ", strip=True))
                        if cand_lead:
                            lead = cand_lead
                            break

    inst = pick_field(["yürütücü kurum", "kurum adı", "kuruluş", "üniversite", "okul"])
    city = pick_field(["il", "şehir", "ilçe"])
    start_date = pick_field(["başlangıç"])
    end_date = pick_field(["bitiş"])
    if start_date and end_date:
        dates = f"{start_date} – {end_date}"
    else:
        dates = pick_field(["tarih", "dönem"])

    # Gerçek proje özeti (4000.tubitak.gov.tr özel sınıfları)
    summary_el = soup.select_one(".field--name-field-proje-ozeti, .project-summary-content")
    summary = clean_whitespace(summary_el.get_text(" ", strip=True)) if summary_el else pick_field(["özet", "amaç", "kapsam", "açıklama", "hakkında", "proje özeti"])

    # Gerçek hedef kitle
    target_el = soup.select_one(".field--name-field-hedef-kitle, .project-target-content")
    target = clean_whitespace(target_el.get_text(" ", strip=True)) if target_el else pick_field(["hedef kitle", "katılımcı"])

    # Anahtar kelimeler (sınıflandırmaya yardımcı olmak için ayrı döndürülür)
    kw_el = soup.select_one(".field--name-field-anahtar-kelimeler")
    keywords_text = clean_whitespace(kw_el.get_text(" ", strip=True)) if kw_el else ""
    keywords_text = re.sub(r"^Anahtar\s+Kelimeler\s*", "", keywords_text, flags=re.IGNORECASE).strip()

    website = pick_field(["web", "internet", "site", "sosyal"])

    # Ek web bağlantıları (proje kendi web sitesi veya basın haberleri)
    extra_urls: List[Dict[str, str]] = [
        {
            "label": f"TÜBİTAK 4008 Proje Kartı ({code})",
            "url": url,
            "type": "TÜBİTAK Proje Kartı",
        }
    ]
    for a in main.find_all("a", href=True):
        href = a["href"].strip()
        if href.startswith(("http://", "https://")) and "4000.tubitak.gov.tr" not in href:
            if not any(skip in href.lower() for skip in ["facebook.com/tubitak", "twitter.com/tubitak", "x.com/tubitak", "instagram.com/tubitak", "youtube.com/tubitak"]):
                lbl = clean_whitespace(a.get_text()) or "Basın / Proje Bağlantısı"
                if len(lbl) > 60:
                    lbl = "Proje Web / Kaynak Bağlantısı"
                u_type = "Haber / Duyuru" if any(k in href.lower() for k in ["haber", "press", "duyuru", "meb.k12.tr"]) else "Proje Web Sitesi"
                if not any(u["url"] == href for u in extra_urls):
                    extra_urls.append({"label": lbl, "url": href, "type": u_type})

    # Boilerplate cümleleri temizle
    boilerplate_phrases = [
        "Projenin amacı, kapsamı ve güncel bilgilerine aşağıdan ulaşabilirsiniz.",
        "Proje kapsamında gerçekleştirilen etkinliklerden kareler.",
        "İnternette yer alan projemizle ilgili haberlere ulaşmak için resimlere tıklayınız:",
    ]
    for bp in boilerplate_phrases:
        summary = summary.replace(bp, "").strip()

    full_text = clean_whitespace(main.get_text(" ", strip=True))
    if not summary:
        paras = [
            clean_whitespace(p.get_text(" ", strip=True))
            for p in main.find_all("p")
            if len(clean_whitespace(p.get_text())) > 60
            and not any(bp in p.get_text() for bp in boilerplate_phrases)
        ]
        summary = " ".join(paras[:2])

    raw_summary_full = summary
    if dates and dates not in summary:
        summary = f"({dates}) {summary}".strip()
    if target and tr_lower(target) not in tr_lower(summary) and len(summary) < 520:
        summary = f"{summary} Hedef kitle: {target}.".strip()
    if len(summary) > 650:
        summary = summary[:647].rstrip() + "..."
    if not summary:
        summary = "TÜBİTAK 4008 resmî proje kartından aktarılan kayıt; ayrıntılar proje kartı bağlantısındadır."

    lead_and_inst = " — ".join([x for x in [lead, inst] if x]) or "TÜBİTAK 4008 Portal Kaydı"
    detected_city = extract_city(city) if city else extract_city(f"{lead_and_inst} {title} {raw_summary_full}")
    call_label, call_year = infer_call_from_code(code, f"{dates} {full_text[:400]}")

    return {
        "code": code.upper(),
        "title": title or f"TÜBİTAK 4008 Projesi ({code.upper()})",
        "lead_and_institution": lead_and_inst,
        "city": detected_city,
        "call_period": call_label,
        "call_year": call_year,
        "summary": summary,
        "target_audience": target,
        "keywords": keywords_text,
        "urls": extra_urls,
        "website_text": website,
    }


def find_existing_match(existing: List[Dict[str, Any]], scraped: Dict[str, Any]) -> Optional[int]:
    """Mevcut listede proje kodu veya yüksek başlık benzerliğiyle eşleşen kaydın indeksini döndürür."""
    s_code = (scraped.get("code") or "").upper()
    s_norm = normalize_title(scraped.get("title", ""))

    # 1. Kesin proje kodu eşleşmesi
    if s_code:
        for i, item in enumerate(existing):
            if (item.get("project_code") or "").upper() == s_code:
                return i

    # 2. Başlık benzerliği eşleşmesi (kodsuz kayıtları yakalamak için)
    best_idx = None
    best_ratio = 0.0
    for i, item in enumerate(existing):
        e_norm = normalize_title(item.get("title", ""))
        if not e_norm or not s_norm:
            continue
        if e_norm == s_norm:
            return i
        # Alt başlık eklenmiş kodsuz kayıt eşleşmesi (ör. T4008-152 ↔ 325B435)
        if not item.get("project_code"):
            short_len = min(len(e_norm), len(s_norm))
            if short_len >= 32 and (s_norm.startswith(e_norm) or e_norm.startswith(s_norm)):
                return i
            e_head = normalize_title(item.get("title", "").split(":")[0])
            s_head = normalize_title(scraped.get("title", "").split(":")[0])
            if len(e_head) >= 28 and e_head == s_head:
                return i
        ratio = difflib.SequenceMatcher(None, e_norm, s_norm).ratio()
        if ratio > best_ratio:
            best_ratio = ratio
            best_idx = i

    if best_idx is not None and best_ratio >= 0.86:
        # Aynı çağrı veya biri kodsuzsa eşleştir
        existing_code = existing[best_idx].get("project_code")
        if not existing_code or existing_code.upper() == s_code:
            return best_idx

    return None


def export_csv(records: List[Dict[str, Any]], out_path: Path) -> None:
    csv_fields = [
        "id", "call_period", "call_year", "project_code", "title", "lead_and_institution",
        "institution_type", "city", "region", "call_area", "is_ai_focused", "ai_role",
        "themes", "disability_groups", "group_structure", "stakeholders",
        "only_special_needs_bonus_potential", "family_model", "implementation_methods",
        "is_recurring_series", "series_name", "has_academic_publication", "publication_note",
        "similarity_to_my_project", "summary_and_outputs", "primary_url", "all_urls"
    ]
    with out_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=csv_fields)
        w.writeheader()
        for p in records:
            row = {
                k: p.get(k)
                for k in csv_fields
                if k not in ["themes", "disability_groups", "stakeholders", "implementation_methods", "primary_url", "all_urls"]
            }
            row["themes"] = " | ".join(p.get("themes", []))
            row["disability_groups"] = " | ".join(p.get("disability_groups", []))
            row["stakeholders"] = " | ".join(p.get("stakeholders", []))
            row["implementation_methods"] = " | ".join(p.get("implementation_methods", []))
            urls = p.get("urls", [])
            row["primary_url"] = urls[0]["url"] if urls else ""
            row["all_urls"] = " | ".join(f"{u['label']}: {u['url']}" for u in urls)
            w.writerow(row)


def update_program_meta(meta_path: Path, records: List[Dict[str, Any]]) -> None:
    if not meta_path.exists():
        return
    with meta_path.open("r", encoding="utf-8") as f:
        meta = json.load(f)

    total_ver = len(records)
    by_call: Dict[str, int] = {}
    for r in records:
        cp = r.get("call_period", "")
        by_call[cp] = by_call.get(cp, 0) + 1

    total_supported = meta.get("dataset_coverage", {}).get("total_supported_projects_2022_2025", 287)
    # 5. Çağrı projeleri eklenirse toplam desteklenen üstüne çıkabilir; oranı 100'de sabitle
    cov_count_2022_2025 = sum(
        v for k, v in by_call.items() if not k.startswith("5.")
    )
    meta["dataset_coverage"]["verified_projects_in_portal"] = total_ver
    meta["dataset_coverage"]["coverage_percent"] = round(min(100.0, (cov_count_2022_2025 / max(1, total_supported)) * 100), 1)
    meta["dataset_coverage"]["unindexed_archive_projects"] = max(0, total_supported - cov_count_2022_2025)
    meta["dataset_coverage"]["last_synced_at"] = datetime.now().strftime("%Y-%m-%d %H:%M")

    for row in meta.get("call_statistics", []):
        cname = row.get("call")
        if cname in by_call:
            row["verified"] = by_call[cname]

    with meta_path.open("w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)


def locate_data_dir() -> Path:
    for candidate in [Path("data"), Path("src/data"), Path("kit/data"), Path(".")]:
        if (candidate / "projects_215.json").exists():
            return candidate
    raise FileNotFoundError(
        "projects_215.json bulunamadı! Betiği ZIP paketini çıkardığınız ana klasörde çalıştırın."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="TÜBİTAK 4008 eksik projeleri 4000.tubitak.gov.tr portalından tamamlar.")
    parser.add_argument("--dry-run", action="store_true", help="Dosyaları değiştirmeden ön izleme yapar.")
    parser.add_argument("--no-sync", action="store_true", help="projects_215.json üzerine yazmaz; yalnızca projects_complete.json üretir.")
    parser.add_argument("--max-pages", type=int, default=40, help="Her liste için taranacak en fazla sayfa sayısı.")
    parser.add_argument("--delay", type=float, default=0.7, help="İstekler arası bekleme süresi (saniye).")
    parser.add_argument("--insecure", action="store_true", help="SSL sertifika doğrulamasını devre dışı bırakır.")
    args = parser.parse_args()

    verify_ssl = not args.insecure
    if args.insecure:
        import urllib3
        urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

    data_dir = locate_data_dir()
    base_json_path = data_dir / "projects_215.json"
    print(f"Veri klasörü bulundu: {data_dir.resolve()}")

    with base_json_path.open("r", encoding="utf-8") as f:
        records: List[Dict[str, Any]] = json.load(f)

    # Mevcut 215 kaydın kurum türü sınıflamasını Türkçe İ/I uyumlu düzelt
    for r in records:
        if r.get("institution_type") == "Belirtilmemiş / Portal Kaydı":
            fixed = classify_institution_type(r.get("lead_and_institution", ""))
            if fixed != "Belirtilmemiş / Portal Kaydı":
                r["institution_type"] = fixed

    print(f"Başlangıç veri seti: {len(records)} doğrulanmış proje.")
    session = requests.Session()

    # 1. Güncel 4. Çağrı (4008) sayfalarını tara
    print("\n--- 1. ADIM: Güncel 4008 Portalı Taranıyor (/4008) ---")
    discovered = crawl_listing_pages(
        session=session,
        base_path="/4008",
        base_params={"destek_programi": "9"},
        max_pages=min(args.max_pages, 25),
        delay=args.delay,
        verify_ssl=verify_ssl,
        label="4008-Güncel",
    )

    # 1b. /projeler?destek_programi=9 (1 tabanlı sayfalama, 20 kart/sayfa)
    print("\n--- 1B. ADIM: Genel Projeler Listesi Taranıyor (/projeler?destek_programi=9) ---")
    projeler_links: Dict[str, str] = {}
    for pg in range(1, 7):
        p_url = f"{BASE_URL}/projeler?{urlencode({'destek_programi': '9', 'page': str(pg)})}"
        p_html = fetch_html(session, p_url, verify_ssl=verify_ssl)
        if not p_html:
            continue
        p_found = extract_4008_links_from_listing(p_html)
        p_new = 0
        for code, link in p_found:
            if code not in projeler_links:
                projeler_links[code] = link
                p_new += 1
        print(f"[4008-Projeler] Sayfa {pg:02d}: {len(p_found)} kart bulundu, {p_new} yeni (Toplam: {len(projeler_links)})")
        time.sleep(args.delay)
    discovered.update(projeler_links)

    # 2. Geçmiş Çağrılar Arşivini (/arsiv) tara (1 tabanlı, sayfa 12'ye kadar)
    print("\n--- 2. ADIM: Geçmiş Çağrılar Arşivi Taranıyor (/arsiv) ---")
    arsiv_home = fetch_html(session, f"{BASE_URL}/arsiv", verify_ssl=verify_ssl)
    archive_params = discover_archive_4008_filter(arsiv_home) if arsiv_home else {"destek_programi": "9"}
    print(f"Arşiv 4008 filtre parametresi tespit edildi: {archive_params}")

    archive_links: Dict[str, str] = {}
    for pg in range(1, 13):
        aq = dict(archive_params)
        aq["page"] = str(pg)
        a_url = f"{BASE_URL}/arsiv?{urlencode(aq)}"
        a_html = fetch_html(session, a_url, verify_ssl=verify_ssl)
        if not a_html:
            continue
        a_found = extract_4008_links_from_listing(a_html)
        a_new = 0
        for code, link in a_found:
            if code not in archive_links:
                archive_links[code] = link
                a_new += 1
        print(f"[4008-Arşiv-Filtreli] Sayfa {pg:02d}: {len(a_found)} kart bulundu, {a_new} yeni (Toplam: {len(archive_links)})")
        time.sleep(args.delay)
    discovered.update(archive_links)

    # Eğer filtreli arşiv az döndürdüyse genel arşivi tarayıp /4008/ linklerini ayıkla
    if len(archive_links) < 40:
        print("Filtreli arşiv sınırlı sonuç verdi; genel arşiv (/arsiv) taranıp /4008/ kartları ayıklanıyor...")
        general_links = crawl_listing_pages(
            session=session,
            base_path="/arsiv",
            base_params={},
            max_pages=args.max_pages,
            delay=args.delay,
            verify_ssl=verify_ssl,
            label="4008-Arşiv-Genel",
        )
        discovered.update(general_links)

    print(f"\nToplam benzersiz /4008/<kod> proje kartı tespit edildi: {len(discovered)}")

    # 3. Her proje kartının detayını çek ve mevcut veriyle birleştir
    print("\n--- 3. ADIM: Proje Kartları Çekiliyor ve Birleştiriliyor ---")
    enriched_count = 0
    added_count = 0
    failed_urls: List[str] = []
    newly_added_ai: List[Dict[str, Any]] = []

    sorted_codes = sorted(discovered.items())
    for idx, (code, url) in enumerate(sorted_codes, 1):
        # Mevcut kayıtta bu kod zaten varsa ve doğrudan kart URL'si + özet tamsa hızlı geç
        existing_idx = None
        for i, item in enumerate(records):
            if (item.get("project_code") or "").upper() == code:
                existing_idx = i
                break

        if existing_idx is not None:
            ex = records[existing_idx]
            has_card_url = any(url.lower() == u.get("url", "").lower() for u in ex.get("urls", []))
            needs_enrichment = (
                not has_card_url
                or ex.get("city") == "Belirtilmemiş"
                or "Portal" in ex.get("lead_and_institution", "")
            )
            if not needs_enrichment:
                continue

        html = fetch_html(session, url, verify_ssl=verify_ssl)
        if not html:
            failed_urls.append(url)
            continue

        parsed = parse_project_detail_page(code, url, html)
        match_idx = existing_idx if existing_idx is not None else find_existing_match(records, parsed)

        if match_idx is not None:
            ex = records[match_idx]
            changed = False
            if not ex.get("project_code"):
                ex["project_code"] = parsed["code"]
                changed = True
            if ex.get("city") in ["Belirtilmemiş", None, ""] and parsed["city"] != "Belirtilmemiş":
                ex["city"] = parsed["city"]
                ex["region"] = REGION_MAP.get(parsed["city"], "Belirtilmemiş / Türkiye Geneli")
                changed = True
            if "Portal" in ex.get("lead_and_institution", "") and "Portal" not in parsed["lead_and_institution"]:
                ex["lead_and_institution"] = parsed["lead_and_institution"]
                ex["institution_type"] = classify_institution_type(parsed["lead_and_institution"])
                changed = True
            existing_urls = {u["url"].lower() for u in ex.get("urls", [])}
            for new_u in parsed["urls"]:
                if new_u["url"].lower() not in existing_urls:
                    ex.setdefault("urls", []).insert(0, new_u)
                    changed = True
            if changed:
                enriched_count += 1
        else:
            extra_classify_text = " ".join(filter(None, [parsed["summary"], parsed.get("target_audience", ""), parsed.get("keywords", "")]))
            new_rec = classify_record(
                call_label=parsed["call_period"],
                year=parsed["call_year"],
                code=parsed["code"],
                title=parsed["title"],
                inst=parsed["lead_and_institution"],
                city=parsed["city"],
                summary=extra_classify_text,
                urls=parsed["urls"],
            )
            new_rec["summary_and_outputs"] = clean_whitespace(parsed["summary"])
            new_rec["id"] = f"T4008-{len(records) + 1:03d}"
            records.append(new_rec)
            added_count += 1
            if new_rec["is_ai_focused"]:
                newly_added_ai.append({"code": new_rec["project_code"], "title": new_rec["title"], "call": new_rec["call_period"]})
            print(f"  + [{new_rec['call_period']}] {new_rec['project_code']} | {new_rec['city']} | {new_rec['title'][:64]}")

        if idx % 20 == 0:
            print(f"  ... ilerleme: {idx}/{len(sorted_codes)} kart işlendi (Yeni: {added_count}, Zenginleştirilen: {enriched_count})")
        time.sleep(args.delay)

    # Çağrı yılı ve ID düzenleme
    by_call_summary: Dict[str, int] = {}
    for r in records:
        cp = r["call_period"]
        by_call_summary[cp] = by_call_summary.get(cp, 0) + 1

    report = {
        "synced_at": datetime.now().isoformat(timespec="seconds"),
        "initial_count": len(records) - added_count,
        "newly_added_count": added_count,
        "enriched_existing_count": enriched_count,
        "final_total_count": len(records),
        "total_ai_focused_count": sum(1 for r in records if r.get("is_ai_focused")),
        "newly_added_ai_projects": newly_added_ai,
        "counts_by_call": by_call_summary,
        "failed_urls": failed_urls,
    }

    print("\n================ SENKRONİZASYON ÖZETİ ================")
    print(json.dumps(report, ensure_ascii=False, indent=2))

    if args.dry_run:
        print("\n[--dry-run] Aktif olduğu için hiçbir dosya değiştirilmedi.")
        return

    # 4. Dosyaları kaydet
    complete_json = data_dir / "projects_complete.json"
    complete_csv = data_dir / "projects_complete.csv"
    report_json = data_dir / "sync_report.json"

    with complete_json.open("w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2)
    export_csv(records, complete_csv)
    with report_json.open("w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(f"\nKaydedildi: {complete_json}")
    print(f"Kaydedildi: {complete_csv}")
    print(f"Kaydedildi: {report_json}")

    if not args.no_sync:
        backup_path = data_dir / "projects_215.json.bak"
        if not backup_path.exists():
            shutil.copy2(base_json_path, backup_path)
            print(f"Yedek alındı: {backup_path}")

        # Portal dosyalarını doğrudan güncelle (hem data/ hem varsa src/data/)
        sync_targets = [base_json_path]
        src_data_json = Path("src/data/projects_215.json")
        if src_data_json.exists() and src_data_json.resolve() != base_json_path.resolve():
            sync_targets.append(src_data_json)

        for target in sync_targets:
            with target.open("w", encoding="utf-8") as f:
                json.dump(records, f, ensure_ascii=False, indent=2)
            print(f"Portal veri dosyası güncellendi: {target}")

        for meta_cand in [data_dir / "program_meta_2026.json", Path("src/data/program_meta_2026.json")]:
            if meta_cand.exists():
                update_program_meta(meta_cand, records)
                print(f"Meta istatistikleri güncellendi: {meta_cand}")

        export_csv(records, data_dir / "projects_215.csv")

    print("\nTamamlandı! Portalı yeniden başlattığınızda (npm run dev / npm run build) tüm yeni projeler otomatik görünecektir.")


if __name__ == "__main__":
    main()
