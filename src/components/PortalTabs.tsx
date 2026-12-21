import { useRef, type KeyboardEvent } from 'react';
import {
  BarChart3,
  Bot,
  Repeat,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { PortalTabId } from '@/types/portal';

interface TabDefinition {
  id: PortalTabId;
  label: string;
  shortBadge?: string;
  Icon: typeof Search;
}

interface PortalTabsProps {
  activeTab: PortalTabId;
  onSelectTab: (tab: PortalTabId) => void;
  totalProjects: number;
  aiCount: number;
  basketCount: number;
  proposalsCount: number;
  alarmDoneCount: number;
  alarmTotalCount: number;
}

export function PortalTabs({
  activeTab,
  onSelectTab,
  totalProjects,
  aiCount,
  basketCount,
  proposalsCount,
  alarmDoneCount,
  alarmTotalCount,
}: PortalTabsProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: TabDefinition[] = [
    {
      id: 'explorer',
      label: 'Proje Kaşifi',
      shortBadge: String(totalProjects),
      Icon: Search,
    },
    {
      id: 'ai-lab',
      label: 'YZ Laboratuvarı',
      shortBadge: String(aiCount),
      Icon: Bot,
    },
    {
      id: 'analytics',
      label: 'Analitik & Fırsat Haritası',
      Icon: BarChart3,
    },
    {
      id: 'series-pubs',
      label: 'Seri & Akademik Yayınlar',
      Icon: Repeat,
    },
    {
      id: 'comparison',
      label: 'Karşılaştırma & PBS Üretici',
      shortBadge: basketCount > 0 ? String(basketCount) : undefined,
      Icon: Scale,
    },
    {
      id: 'compliance',
      label: '2026 Mevzuat & OPUS Kalkanı',
      shortBadge: `${alarmDoneCount}/${alarmTotalCount}`,
      Icon: ShieldAlert,
    },
    {
      id: 'ai-proposals',
      label: 'YZ Proje Önerileri',
      shortBadge: String(proposalsCount),
      Icon: Sparkles,
    },
  ];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== -1) {
      event.preventDefault();
      const targetTab = tabs[nextIndex];
      onSelectTab(targetTab.id);
      const btn = buttonRefs.current[nextIndex];
      btn?.focus();
      btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  return (
    <div className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-card)]/95 backdrop-blur-sm shadow-xs">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Portal modülleri"
          className="tabs-scroller flex flex-nowrap items-stretch gap-1"
        >
          {tabs.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            const Icon = tab.Icon;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={(e) => {
                  onSelectTab(tab.id);
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`inline-flex min-h-[50px] items-center gap-2 px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.shortBadge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      isSelected
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.shortBadge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
