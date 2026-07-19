import React from 'react';
import { Brand } from './types';
import { UI_Card, UI_Stat, UI_SocialIcon, UI_AvatarStack, UI_IconBox, UI_LogoImage } from './DesignSystem';

interface BrandCardProps {
  brand: Brand;
  onClick?: (brand: Brand) => void;
}

const BrandCard: React.FC<BrandCardProps> = ({ brand, onClick }) => {
  return (
    <UI_Card onClick={() => onClick?.(brand)}>
      {/* Identity */}
      <UI_IconBox size="lg" className="group-hover:opacity-80 transition-all border border-[#f0f0f0]">
        <UI_LogoImage src={brand.logo} name={brand.name} />
      </UI_IconBox>

      <div className="flex flex-col gap-0.5 w-40 shrink-0">
        <div className="text-[rgba(0,0,0,0.88)] text-[14px] font-semibold leading-tight group-hover:text-[#1677ff] transition-colors">
          {brand.name}
        </div>
        <div className="flex gap-1.5 items-center">
          {brand.socials.slice(0, 3).map((s, idx) => (
            <UI_SocialIcon key={idx} platform={s.platform} className="text-[11px] opacity-40" />
          ))}
        </div>
      </div>

      {/* Platforms */}
      <div className="flex justify-start items-start gap-6 flex-1 ml-3 pt-1">
        {brand.socials.slice(0, 4).map((social, idx) => (
          <div key={idx} className="flex flex-col items-center gap-[2px] min-w-[48px]">
            <UI_SocialIcon platform={social.platform} className="text-[18px] opacity-70" />
            <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)] leading-none">{social.count}</span>
          </div>
        ))}
      </div>

      {/* Talent */}
      <div className="w-[160px] flex justify-start items-center gap-3 shrink-0 border-l border-[#f0f0f0] pl-5">
        <UI_AvatarStack items={brand.influencers} count={brand.influencers.length} />
        <span className="text-[11px] text-[rgba(0,0,0,0.45)]">Talent</span>
      </div>

      {/* KPIs */}
      <div className="flex justify-end items-center gap-6 shrink-0 pr-1 border-l border-[#f0f0f0] pl-6">
        <UI_Stat label="Eng." value={brand.engagement} />
        <UI_Stat label="Reach" value={brand.avgReach} />
        <UI_Stat label="Value" value={brand.mediaValue} color="text-[#1677ff]" />
      </div>
    </UI_Card>
  );
};

export default BrandCard;
