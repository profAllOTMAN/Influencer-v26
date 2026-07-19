/**
 * Design System — Ant Design Inspired
 * Clean, professional component library with consistent tokens.
 * Primary: #1677ff | Success: #52c41a | Warning: #faad14 | Error: #ff4d4f
 */

import React, { useState } from 'react';
import { SocialMetric } from './types';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ATOMS: Primitives
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export const UI_Badge: React.FC<{ label: string; colorClass?: string }> = ({
  label,
  colorClass = "bg-[#e6f4ff] text-[#1677ff] border-[#91caff]"
}) => (
  <div className={`px-2 py-0.5 ${colorClass} rounded-[4px] border flex justify-center items-center shrink-0`}>
    <span className="text-[11px] font-medium leading-[18px] whitespace-nowrap">{label}</span>
  </div>
);

export const UI_Label: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span className={`text-[rgba(0,0,0,0.45)] text-[12px] font-normal ${className}`}>
    {children}
  </span>
);

export const UI_Value: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span className={`text-[rgba(0,0,0,0.88)] text-[14px] font-semibold leading-tight ${className}`}>
    {children}
  </span>
);

export const UI_IconBox: React.FC<{ children: React.ReactNode; size?: "sm" | "md" | "lg"; className?: string }> = ({
  children,
  size = "md",
  className = ""
}) => {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14"
  };
  return (
    <div className={`${sizes[size]} rounded-lg overflow-hidden bg-white flex items-center justify-center p-1.5 ${className}`}>
      {children}
    </div>
  );
};

export const UI_LogoImage: React.FC<{
  src: string;
  name: string;
  className?: string;
  textClassName?: string;
}> = ({
  src,
  name,
  className = "w-full h-full",
  textClassName = "text-[12px]"
}) => {
  const [didError, setDidError] = useState(false);
  const initials = name
    .split(/\s|-/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();
  const logoClassName = `${className} rounded-md bg-[#fafafa] p-0.5`;

  if (didError || !src) {
    return (
      <div className={`${logoClassName} text-[#1677ff] flex items-center justify-center font-semibold ${textClassName}`}>
        {initials || 'BR'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className={`${logoClassName} object-contain`}
      onError={() => setDidError(true)}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  );
};

export const UI_BrandLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <div className="relative flex items-center justify-center">
      <div className="w-8 h-8 bg-[#1677ff] rounded-lg flex items-center justify-center shadow-sm">
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M21 5c0 1.66-4 3-9 3s-9-1.34-9-3V5" />
        </svg>
      </div>
      <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#52c41a] rounded-full border-2 border-white"></div>
    </div>
    <div className="flex flex-col">
      <span className="text-[rgba(0,0,0,0.88)] font-semibold text-[14px] tracking-tight leading-none">Monitoring</span>
      <span className="text-[#1677ff] font-medium text-[10px] tracking-wide leading-none mt-0.5">Influencer</span>
    </div>
  </div>
);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MOLECULES: Reusable Patterns
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export const UI_Stat: React.FC<{
  label: string;
  value: string | number;
  color?: string;
  align?: "start" | "center" | "end";
}> = ({
  label,
  value,
  color = "text-[rgba(0,0,0,0.88)]",
  align = "start"
}) => (
  <div className={`flex flex-col items-${align} gap-0.5 min-w-[50px] leading-tight`}>
    <UI_Value className={color}>{value}</UI_Value>
    <UI_Label>{label}</UI_Label>
  </div>
);

export const PLATFORM_META: Record<SocialMetric['platform'], { label: string; color: string; icon: string }> = {
  instagram: { label: 'Instagram', color: '#E4405F', icon: 'https://cdn.simpleicons.org/instagram/E4405F' },
  facebook: { label: 'Facebook', color: '#0866FF', icon: 'https://cdn.simpleicons.org/facebook/0866FF' },
  tiktok: { label: 'TikTok', color: '#111111', icon: 'https://cdn.simpleicons.org/tiktok/111111' },
  youtube: { label: 'YouTube', color: '#FF0000', icon: 'https://cdn.simpleicons.org/youtube/FF0000' },
  snapchat: { label: 'Snapchat', color: '#FFFC00', icon: 'https://cdn.simpleicons.org/snapchat/111111' },
  x: { label: 'X', color: '#111111', icon: 'https://cdn.simpleicons.org/x/111111' },
};

export const UI_SocialIcon: React.FC<{ platform: SocialMetric['platform']; className?: string }> = ({ platform, className = "" }) => {
  const meta = PLATFORM_META[platform];
  return (
    <span
      className={`inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white border border-[#f0f0f0] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ${className}`}
      title={meta.label}
    >
      <img src={meta.icon} alt={meta.label} className="w-4 h-4 object-contain" loading="lazy" />
    </span>
  );
};

export const UI_AvatarStack: React.FC<{ items: string[]; count?: number; size?: number }> = ({ items, count }) => (
  <div className="flex -space-x-2">
    {items.slice(0, 4).map((src, i) => (
      <img key={i} src={src} className="w-7 h-7 rounded-full border-2 border-white object-cover" alt="" />
    ))}
    {count && count > 4 && (
      <div className="w-7 h-7 rounded-full border-2 border-white bg-[#fafafa] flex items-center justify-center text-[10px] font-medium text-[rgba(0,0,0,0.45)]">
        +{count - 4}
      </div>
    )}
  </div>
);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ORGANISMS: Layout Containers
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export const UI_Card: React.FC<{ children: React.ReactNode; onClick?: () => void; className?: string }> = ({
  children,
  onClick,
  className = ""
}) => (
  <div
    onClick={onClick}
    className={`w-full px-5 py-3 bg-white flex justify-start items-center gap-4 rounded-lg border border-[#f0f0f0] mb-2 hover:border-[#1677ff] hover:shadow-[0_1px_2px_-2px_rgba(0,0,0,0.16),0_3px_6px_0_rgba(0,0,0,0.12),0_5px_12px_4px_rgba(0,0,0,0.09)] transition-all group min-h-[72px] cursor-pointer ${className}`}
  >
    {children}
  </div>
);
