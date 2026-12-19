import {
  Archive,
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  Globe,
  Newspaper,
} from 'lucide-react';
import type { ProjectUrl } from '@/types/portal';

interface UrlStyle {
  shortLabel: string;
  className: string;
  Icon: typeof ExternalLink;
}

function getUrlStyle(type: string): UrlStyle {
  switch (type) {
    case 'TÜBİTAK Proje Kartı':
      return {
        shortLabel: 'Proje Kartı',
        className:
          'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100',
        Icon: ExternalLink,
      };
    case 'Resmî Kabul Listesi PDF':
      return {
        shortLabel: 'Resmî PDF',
        className: 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100',
        Icon: FileText,
      };
    case 'Akademik Yayın / AVESİS':
      return {
        shortLabel: 'Yayın / AVESİS',
        className:
          'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100',
        Icon: BookOpen,
      };
    case 'Kurumsal / Üniversite Sayfası':
      return {
        shortLabel: 'Kurumsal',
        className: 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100',
        Icon: Building2,
      };
    case 'Haber / Duyuru':
      return {
        shortLabel: 'Basın / Haber',
        className:
          'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100',
        Icon: Newspaper,
      };
    case 'TÜBİTAK Etkinlik Sayfası':
      return {
        shortLabel: 'Etkinlik',
        className: 'border-cyan-200 bg-cyan-50 text-cyan-900 hover:bg-cyan-100',
        Icon: Calendar,
      };
    case 'Proje Web Sitesi':
      return {
        shortLabel: 'Web Sitesi',
        className:
          'border-violet-200 bg-violet-50 text-violet-900 hover:bg-violet-100',
        Icon: Globe,
      };
    default:
      return {
        shortLabel: 'TÜBİTAK Arşiv',
        className:
          'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200',
        Icon: Archive,
      };
  }
}

interface UrlBadgesProps {
  urls: ProjectUrl[];
  compact?: boolean;
  maxVisible?: number;
}

export function UrlBadges({ urls, compact = false, maxVisible }: UrlBadgesProps) {
  if (!urls || urls.length === 0) {
    return (
      <span className="text-xs text-slate-500">Doğrulanmış bağlantı kaydı yok.</span>
    );
  }

  const visibleUrls = maxVisible ? urls.slice(0, maxVisible) : urls;
  const hiddenCount = maxVisible ? Math.max(0, urls.length - maxVisible) : 0;

  return (
    <ul className={`flex flex-wrap gap-1.5 ${compact ? 'items-center' : 'items-stretch'}`}>
      {visibleUrls.map((entry, idx) => {
        const { shortLabel, className, Icon } = getUrlStyle(entry.type);
        return (
          <li key={`${entry.url}-${idx}`}>
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium transition-colors ${className}`}
              aria-label={`${entry.label} (${entry.type}, yeni sekmede açılır)`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className={compact ? '' : 'leading-snug'}>
                {compact ? shortLabel : entry.label}
              </span>
            </a>
          </li>
        );
      })}
      {hiddenCount > 0 && (
        <li className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600">
          +{hiddenCount} kaynak
        </li>
      )}
    </ul>
  );
}
