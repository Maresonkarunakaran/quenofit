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
  className?: string;
}

export function TubelightNavbar({
  items,
  activeTab: controlledActiveTab,
  onTabChange,
  className = '',
}: TubelightNavbarProps) {
  const [internalActiveTab, setInternalActiveTab] = useState<string>(items[0]?.name ?? '');
  const activeTab = controlledActiveTab ?? internalActiveTab;

  useEffect(() => {
    if (controlledActiveTab !== undefined) {
      setInternalActiveTab(controlledActiveTab);
    }
  }, [controlledActiveTab]);

  const handleSelect = (item: NavItem) => {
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
      <div className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/85 px-1.5 py-1.5 text-slate-700 shadow-[0_8px_30px_rgba(15,20,26,0.14)] backdrop-blur-lg dark:border-slate-800 dark:bg-[#0F141A]/85 dark:text-slate-200">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={() => handleSelect(item)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.name}
              className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:px-4 sm:text-sm ${
                isActive
                  ? 'text-[#DC2626] dark:text-white'
                  : 'text-slate-700 hover:text-[#0F141A] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                <Icon className="h-4 w-4 md:hidden" strokeWidth={2.25} aria-hidden="true" />
                <span className="hidden md:inline">{item.name}</span>
              </span>

              {isActive && (
                <motion.div
                  layoutId="tubelight"
                  className="absolute inset-0 -z-0 rounded-full bg-[#DC2626]/10 dark:bg-[#DC2626]/20"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 30,
                  }}
                >
                  {/* Overhead Signal Red Tubelight Bar + Soft Radial Glow */}
                  <div className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-[#DC2626]">
                    <div className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-[#DC2626]/30 blur-md" />
                    <div className="absolute -top-1 left-0 h-5 w-8 rounded-full bg-[#DC2626]/25 blur-sm" />
                    <div className="absolute top-0 left-2 h-4 w-4 rounded-full bg-[#DC2626]/30 blur-xs" />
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
