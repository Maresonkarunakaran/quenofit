import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface TubelightNavbarProps {
  items: NavItem[];
  activeTab?: string;
  onTabChange?: (name: string) => void;
  onNavigate?: (item: NavItem) => void;
  layoutId?: string;
  className?: string;
}

export function TubelightNavbar({
  items,
  activeTab: controlledActiveTab,
  onTabChange,
  onNavigate,
  layoutId = 'dumbbell-nav',
  className = '',
}: TubelightNavbarProps) {
  const [internalActiveTab, setInternalActiveTab] = useState<string>(items[0]?.name ?? '');
  const activeTab = controlledActiveTab ?? internalActiveTab;

  useEffect(() => {
    if (controlledActiveTab !== undefined) {
      setInternalActiveTab(controlledActiveTab);
    }
  }, [controlledActiveTab]);

  const handleSelect = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item);
    }
    if (controlledActiveTab === undefined) {
      setInternalActiveTab(item.name);
    }
    onTabChange?.(item.name);
  };

  return (
    <nav
      aria-label="Primary"
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:static md:translate-x-0 ${className}`}
    >
      <div className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/85 px-1.5 py-1.5 text-slate-700 shadow-[0_8px_30px_rgba(15,20,26,0.14)] backdrop-blur-lg">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={(e) => handleSelect(e, item)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.name}
              className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:px-4 sm:text-sm ${
                isActive
                  ? 'text-[#DC2626]'
                  : 'text-slate-700 hover:text-[#0F141A]'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                <Icon className="h-4 w-4 md:hidden" strokeWidth={2.25} aria-hidden="true" />
                <span className="hidden md:inline">{item.name}</span>
              </span>

              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  className="absolute inset-0 -z-0 rounded-full bg-[#DC2626]/10"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 350,
                    damping: 32,
                  }}
                >
                  {/* Sliding Dumbbell Indicator above Active Tab */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full bg-white px-1.5 py-0.5 shadow-[0_2px_8px_rgba(220,38,38,0.28)] ring-1 ring-[#DC2626]/25"
                  >
                    <svg
                      width="22"
                      height="10"
                      viewBox="0 0 22 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Left plates */}
                      <rect x="0.5" y="2" width="2" height="6" rx="0.8" fill="#0F141A" />
                      <rect x="3" y="0.75" width="2.5" height="8.5" rx="1" fill="#DC2626" />
                      {/* Center bar */}
                      <rect x="5.5" y="4" width="11" height="2" rx="1" fill="#0F141A" />
                      {/* Right plates */}
                      <rect x="16.5" y="0.75" width="2.5" height="8.5" rx="1" fill="#DC2626" />
                      <rect x="19.5" y="2" width="2" height="6" rx="0.8" fill="#0F141A" />
                    </svg>
                  </div>
                </motion.div>
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
