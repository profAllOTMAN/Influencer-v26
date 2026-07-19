import React, { useMemo } from 'react';
import { Brand } from './types';
import { BRANDS, CAMPAIGNS, INFLUENCERS, MEDIA_ITEMS } from './constants';
import { UI_AvatarStack, UI_LogoImage, UI_SocialIcon } from './DesignSystem';
import ApexPanel from './ApexPanel';
import {
  IconArrowLeft,
  IconBolt,
  IconChartBar,
  IconCoin,
  IconExternalLink,
  IconFolder,
  IconHeartHandshake,
  IconTrendingUp,
  IconUsers
} from '@tabler/icons-react';

interface BrandDetailProps {
  brand: Brand;
  onBack: () => void;
}

const formatCompact = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(value);
};

const BrandStat: React.FC<{ icon: React.ReactNode; label: string; value: string; iconBg: string }> = ({ icon, label, value, iconBg }) => (
  <div className="flex items-center gap-3 px-4 py-3 bg-white border border-[#f0f0f0] rounded-lg min-w-0 hover:border-[#d9d9d9] transition-colors">
    <div className={`w-8 h-8 ${iconBg} rounded-lg flex items-center justify-center shrink-0`}>{icon}</div>
    <div className="flex flex-col min-w-0">
      <span className="text-[12px] text-[rgba(0,0,0,0.45)] leading-none">{label}</span>
      <span className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] leading-tight truncate">{value}</span>
    </div>
  </div>
);

const BrandDetail: React.FC<BrandDetailProps> = ({ brand, onBack }) => {
  const brandMedia = MEDIA_ITEMS.filter(item => item.brandId === brand.id);
  const brandCampaigns = CAMPAIGNS.filter(campaign => campaign.clientLogo === brand.logo || campaign.client === brand.name);
  const totalReach = brandMedia.reduce((sum, item) => sum + item.reach, 0);
  const totalValue = brandMedia.reduce((sum, item) => sum + item.value, 0);
  const avgEngagement = brandMedia.length
    ? Math.round(brandMedia.reduce((sum, item) => sum + item.engagement, 0) / brandMedia.length)
    : 0;

  const partnerInfluencers = useMemo(() => (
    INFLUENCERS.filter(influencer => influencer.partnerBrands?.includes(brand.logo))
  ), [brand.logo]);

  const platformData = brand.socials.map(social => ({
    label: social.platform,
    value: Number(social.count.replace(/[^\d.]/g, '')) * (social.count.includes('M') ? 1000000 : social.count.includes('K') ? 1000 : 1)
  }));

  const contentMix = ['post', 'story', 'reel', 'short', 'video', 'carousel'].map(type => ({
    label: type,
    value: brandMedia.filter(item => item.type === type).length
  })).filter(item => item.value > 0);

  const campaignReach = brandCampaigns.map(campaign => ({
    label: campaign.name.split(' ').slice(0, 2).join(' '),
    value: Number(campaign.totalReach.replace(/[^\d.]/g, '')) * 1000000
  }));

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative pb-8">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center gap-1.5 text-[rgba(0,0,0,0.65)] hover:text-[#1677ff] transition-all group">
          <IconArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-normal text-[14px]">Return to Brands</span>
        </button>
        <button className="flex items-center gap-1.5 px-4 py-1.5 bg-[#1677ff] text-white rounded-lg font-normal text-[13px] hover:bg-[#4096ff] transition-all shadow-[0_2px_0_rgba(5,145,255,0.1)]">
          Export Brand Report
          <IconExternalLink size={16} />
        </button>
      </div>

      <div className="bg-white rounded-lg border border-[#f0f0f0] p-6 mb-4">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-xl bg-white border border-[#f0f0f0] flex items-center justify-center p-4 shrink-0">
            <UI_LogoImage src={brand.logo} name={brand.name} textClassName="text-[18px]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)] leading-none">{brand.name}</h1>
              <span className="px-2 py-0.5 bg-[#f6ffed] text-[#52c41a] rounded-[4px] text-[11px] font-medium border border-[#b7eb8f]">Monitored</span>
            </div>
            <p className="text-[rgba(0,0,0,0.65)] text-[14px] leading-relaxed max-w-2xl mb-4">
              Brand intelligence across campaign activity, creator partnerships, platform footprint, and collected media performance.
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-[#f5f5f5]">
              <span className="text-[12px] text-[rgba(0,0,0,0.45)] shrink-0 flex items-center gap-1">
                <IconHeartHandshake size={14} />
                Creator Network
              </span>
              <UI_AvatarStack items={brand.influencers} count={partnerInfluencers.length || brand.influencers.length} />
              <span className="text-[12px] text-[rgba(0,0,0,0.45)]">{partnerInfluencers.length || brand.influencers.length} active relationships</span>
            </div>
          </div>
          <div className="shrink-0 hidden lg:block bg-[#fafafa] rounded-lg p-4 border border-[#f0f0f0]">
            <span className="text-[11px] text-[rgba(0,0,0,0.45)] block mb-3 text-right">Brand Footprint</span>
            <div className="flex flex-col gap-2.5">
              {brand.socials.map((social, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-end">
                  <UI_SocialIcon platform={social.platform} />
                  <div className="flex flex-col items-end min-w-[56px]">
                    <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] leading-none">{social.count}</span>
                    <span className="text-[10px] text-[rgba(0,0,0,0.25)]">audience</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
        <BrandStat icon={<IconUsers size={15} className="text-[#1677ff]" />} label="Creators" value={String(partnerInfluencers.length || brand.influencers.length)} iconBg="bg-[#e6f4ff]" />
        <BrandStat icon={<IconFolder size={15} className="text-[#52c41a]" />} label="Campaigns" value={String(brandCampaigns.length)} iconBg="bg-[#f6ffed]" />
        <BrandStat icon={<IconChartBar size={15} className="text-[#13c2c2]" />} label="Media" value={String(brandMedia.length)} iconBg="bg-[#e6fffb]" />
        <BrandStat icon={<IconTrendingUp size={15} className="text-[#eb2f96]" />} label="Avg. Eng." value={formatCompact(avgEngagement)} iconBg="bg-[#fff0f6]" />
        <BrandStat icon={<IconBolt size={15} className="text-[#faad14]" />} label="Reach" value={formatCompact(totalReach)} iconBg="bg-[#fffbe6]" />
        <BrandStat icon={<IconCoin size={15} className="text-[#722ed1]" />} label="Media Value" value={`$${formatCompact(totalValue)}`} iconBg="bg-[#f9f0ff]" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        <div className="xl:col-span-2">
          <ApexPanel
            label="Campaign Intelligence"
            title="Reach by Campaign"
            type="area"
            value={formatCompact(totalReach)}
            series={[{ name: 'Reach', data: campaignReach.map(item => item.value) }]}
            options={{
              xaxis: { categories: campaignReach.map(item => item.label) },
              yaxis: { labels: { formatter: value => formatCompact(value) } },
              fill: { type: 'gradient', gradient: { opacityFrom: 0.28, opacityTo: 0.03 } },
              tooltip: { y: { formatter: value => `${formatCompact(value)} reached` } }
            }}
          />
        </div>
        <ApexPanel
          label="Platform Split"
          title="Audience Distribution"
          type="donut"
          height={240}
          series={platformData.map(item => item.value)}
          options={{
            labels: platformData.map(item => item.label),
            legend: { position: 'bottom' },
            tooltip: { y: { formatter: value => formatCompact(value) } },
            plotOptions: { pie: { donut: { size: '68%' } } }
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ApexPanel
          label="Collected Media"
          title="Content Format Mix"
          type="bar"
          series={[{ name: 'Assets', data: contentMix.map(item => item.value) }]}
          options={{
            xaxis: { categories: contentMix.map(item => item.label) },
            plotOptions: { bar: { borderRadius: 5, columnWidth: '48%' } }
          }}
        />
        <div className="bg-white rounded-lg border border-[#f0f0f0] p-5">
          <span className="text-[12px] text-[#1677ff] block mb-0.5">Relationship Map</span>
          <h3 className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] mb-4">Top Creator Links</h3>
          <div className="space-y-2">
            {(partnerInfluencers.length ? partnerInfluencers : INFLUENCERS.slice(0, 3)).slice(0, 4).map(influencer => (
              <div key={influencer.id} className="flex items-center justify-between p-3 rounded-lg border border-[#f0f0f0] bg-[#fafafa]">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={influencer.avatar} alt={influencer.name} className="w-9 h-9 rounded-full object-cover border border-[#f0f0f0]" />
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[rgba(0,0,0,0.88)] truncate">{influencer.name}</div>
                    <div className="text-[11px] text-[rgba(0,0,0,0.45)] truncate">{influencer.categories.join(' • ')}</div>
                  </div>
                </div>
                <span className="text-[12px] font-semibold text-[#1677ff]">{influencer.engagement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandDetail;
