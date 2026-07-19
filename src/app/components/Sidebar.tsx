import React from 'react';
import { UI_BrandLogo } from './DesignSystem';
import { AppView } from './types';
import {
  IconLayoutDashboard,
  IconUsers,
  IconHeart,
  IconChartDots,
  IconFileText,
  IconGitCompare,
  IconSettings,
  IconLogout
} from '@tabler/icons-react';

interface SidebarProps {
  activeView?: AppView;
  onViewChange?: (view: AppView) => void;
}

const SidebarItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 px-6 py-2.5 mx-2 rounded-lg cursor-pointer transition-all ${
      isActive
        ? 'bg-[#e6f4ff] text-[#1677ff]'
        : 'text-[rgba(0,0,0,0.65)] hover:bg-[#fafafa] hover:text-[rgba(0,0,0,0.88)]'
    }`}
  >
    <div className={isActive ? 'text-[#1677ff]' : 'text-[rgba(0,0,0,0.45)] transition-colors'}>{icon}</div>
    <span className={`text-[14px] leading-[22px] ${isActive ? 'font-semibold' : 'font-normal'}`}>{label}</span>
  </div>
);

const Sidebar: React.FC<SidebarProps> = ({ activeView = 'influencers', onViewChange }) => {
  const handleBrandClick = () => {
    onViewChange?.('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-60 min-h-screen bg-white border-r border-[#f0f0f0] flex flex-col fixed left-0 top-0 z-[60]">
      <div className="px-6 py-6 border-b border-[#f0f0f0] flex items-center">
        <div
          onClick={handleBrandClick}
          className="cursor-pointer hover:opacity-90 transition-all active:scale-[0.98] group"
          role="button"
          aria-label="Monitoring Influencer Home"
        >
          <UI_BrandLogo />
        </div>
      </div>

      <div className="flex-1 py-4 space-y-0.5">
        <SidebarItem
          icon={<IconLayoutDashboard size={20} stroke={1.5} />}
          label="Campaigns"
          isActive={activeView === 'dashboard'}
          onClick={() => onViewChange?.('dashboard')}
        />
        <SidebarItem
          icon={<IconUsers size={20} stroke={1.5} />}
          label="Influencers"
          isActive={activeView === 'influencers'}
          onClick={() => onViewChange?.('influencers')}
        />
        <SidebarItem
          icon={<IconHeart size={20} stroke={1.5} />}
          label="Brands"
          isActive={activeView === 'brands'}
          onClick={() => onViewChange?.('brands')}
        />
        <SidebarItem
          icon={<IconFileText size={20} stroke={1.5} />}
          label="Media"
          isActive={activeView === 'media'}
          onClick={() => onViewChange?.('media')}
        />
        <SidebarItem
          icon={<IconChartDots size={20} stroke={1.5} />}
          label="Reports"
          isActive={activeView === 'reports'}
          onClick={() => onViewChange?.('reports')}
        />
        <SidebarItem
          icon={<IconGitCompare size={20} stroke={1.5} />}
          label="Comparator"
          isActive={activeView === 'comparator'}
          onClick={() => onViewChange?.('comparator')}
        />
      </div>

      <div className="p-3 border-t border-[#f0f0f0]">
        <SidebarItem icon={<IconSettings size={20} stroke={1.5} />} label="Settings" />
        <SidebarItem icon={<IconLogout size={20} stroke={1.5} />} label="Logout" />
        <div className="mt-3 text-center text-[11px] font-normal text-[rgba(0,0,0,0.25)] leading-[16px] tracking-wide">
          v2.5.0 Plus
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
