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
      <div className="flex items-center gap-1 rounded-full border border-[#E1E8E4] bg-white/90 px-1.5 py-1.5 text-[#5D6B62] shadow-[0_8px_30px_rgba(11,31,23,0.12)] backdrop-blur-lg">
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
              className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] sm:px-4 sm:text-sm ${
                isActive
                  ? 'text-[#0B1F17]'
                  : 'text-[#5D6B62] hover:text-[#0B1F17]'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                <Icon className="h-4 w-4 md:hidden" strokeWidth={2.25} aria-hidden="true" />
                <span className="hidden md:inline">{item.name}</span>
              </span>

              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  className="absolute inset-0 -z-0 rounded-full bg-[#A6FF00]/35 ring-1 ring-[#14532D]/15"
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
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full bg-[#0B1F17] px-1.5 py-0.5 shadow-[0_2px_10px_rgba(11,31,23,0.28)] ring-1 ring-[#A6FF00]/50"
                  >
                    <svg
                      width="22"
                      height="10"
                      viewBox="0 0 22 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Left plates */}
                      <rect x="0.5" y="2" width="2" height="6" rx="0.8" fill="#FFFFFF" />
                      <rect x="3" y="0.75" width="2.5" height="8.5" rx="1" fill="#A6FF00" />
                      {/* Center bar */}
                      <rect x="5.5" y="4" width="11" height="2" rx="1" fill="#FFFFFF" />
                      {/* Right plates */}
                      <rect x="16.5" y="0.75" width="2.5" height="8.5" rx="1" fill="#A6FF00" />
                      <rect x="19.5" y="2" width="2" height="6" rx="0.8" fill="#FFFFFF" />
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
