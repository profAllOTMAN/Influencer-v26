import React from 'react';
import { Influencer } from './types';
import { UI_Card, UI_Stat, UI_SocialIcon, UI_Badge } from './DesignSystem';
import { IconCircleCheck } from '@tabler/icons-react';

interface InfluencerCardProps {
  influencer: Influencer;
  onClick?: (influencer: Influencer) => void;
}

const getCategoryStyles = (category: string) => {
  const normalized = category.toLowerCase();
  if (normalized.includes('fashion')) return 'bg-[#f9f0ff] text-[#722ed1] border-[#d3adf7]';
  if (normalized.includes('family')) return 'bg-[#fff7e6] text-[#fa8c16] border-[#ffd591]';
  if (normalized.includes('travel')) return 'bg-[#e6fffb] text-[#13c2c2] border-[#87e8de]';
  if (normalized.includes('beauty')) return 'bg-[#fff2f0] text-[#ff4d4f] border-[#ffa39e]';
  if (normalized.includes('lifestyle')) return 'bg-[#e6f4ff] text-[#1677ff] border-[#91caff]';
  return 'bg-[#fafafa] text-[rgba(0,0,0,0.65)] border-[#d9d9d9]';
};

const InfluencerCard: React.FC<InfluencerCardProps> = ({ influencer, onClick }) => {
  return (
    <UI_Card onClick={() => onClick?.(influencer)}>
      {/* Identity */}
      <div className="relative shrink-0">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-[#f0f0f0] group-hover:border-[#91caff] transition-all">
          <img className="w-full h-full object-cover" src={influencer.avatar} alt={influencer.name} />
        </div>
        {influencer.isVerified && (
          <div className="absolute -bottom-0.5 -right-0.5 text-[#1677ff] bg-white rounded-full flex items-center justify-center w-4 h-4 border border-[#e6f4ff]">
            <IconCircleCheck size={12} className="text-[#1677ff]" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-0.5 w-40 shrink-0">
        <div className="text-[rgba(0,0,0,0.88)] text-[14px] font-semibold leading-tight group-hover:text-[#1677ff] transition-colors truncate">
          {influencer.name}
        </div>
        <div className="flex gap-1.5 items-center">
          <div className="flex items-center gap-0.5">
            {influencer.locations.map((loc, idx) => (
              <span key={idx} className="text-[12px] leading-none" title={`Active in ${loc}`}>{loc}</span>
            ))}
          </div>
          <span className="text-[11px] font-normal text-[rgba(0,0,0,0.25)]">Active</span>
        </div>
      </div>

      {/* Platforms */}
      <div className="flex justify-start items-center gap-6 flex-1 ml-3">
        {influencer.socials.slice(0, 4).map((social, idx) => (
          <div key={idx} className="flex flex-col items-center gap-[2px] min-w-[48px]">
            <UI_SocialIcon platform={social.platform} className="text-[18px] opacity-70" />
            <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)] leading-none">{social.count}</span>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="w-[160px] flex justify-start items-center gap-1.5 shrink-0 overflow-hidden">
        {influencer.categories.slice(0, 2).map((cat, idx) => (
          <UI_Badge key={idx} label={cat} colorClass={getCategoryStyles(cat)} />
        ))}
      </div>

      {/* KPIs */}
      <div className="flex justify-end items-center gap-6 shrink-0 pr-1 border-l border-[#f0f0f0] pl-6">
        <UI_Stat label="Eng." value={influencer.engagement} />
        <UI_Stat label="Reach" value={influencer.avgReach} />
        <UI_Stat label="Value" value={influencer.mediaValue} color="text-[#1677ff]" />
      </div>
    </UI_Card>
  );
};

export default InfluencerCard;
