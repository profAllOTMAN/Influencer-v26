import React, { useState, useMemo } from 'react';
import { Influencer } from './types';
import { CAMPAIGNS, BRANDS } from './constants';
import { UI_IconBox, UI_LogoImage, UI_SocialIcon } from './DesignSystem';
import ApexPanel from './ApexPanel';
import {
  IconArrowLeft,
  IconExternalLink,
  IconCircleCheck,
  IconTrendingUp,
  IconPlus,
  IconFolder,
  IconHeartHandshake,
  IconSparkles,
  IconUsers,
  IconCoin,
  IconUpload,
  IconBolt
} from '@tabler/icons-react';

interface InfluencerDetailProps {
  influencer: Influencer;
  onBack: () => void;
}

const engagementTrajectoryData = [
  { month: 'JAN', value: 2.8 },
  { month: 'FEB', value: 3.0 },
  { month: 'MAR', value: 3.2 },
  { month: 'APR', value: 3.5 },
  { month: 'MAY', value: 3.3 },
  { month: 'JUN', value: 3.8 },
  { month: 'JUL', value: 4.2 },
  { month: 'AUG', value: 4.5 },
  { month: 'SEP', value: 4.3 },
  { month: 'OCT', value: 4.6 },
  { month: 'NOV', value: 4.8 },
];

const mixAuditData = [
  { label: 'Stories', value: 65 },
  { label: 'Posts', value: 20 },
  { label: 'Reels', value: 55 },
  { label: 'Shorts', value: 15 },
  { label: 'TikToks', value: 10 },
];

const weeklyDeltaData = [
  { label: 'W1', value: 30 },
  { label: 'W2', value: 42 },
  { label: 'W3', value: 55 },
  { label: 'W4', value: 70 },
  { label: 'W5', value: 78 },
];

const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  iconBg?: string;
}> = ({ icon, label, value, iconBg = 'bg-[#e6f4ff]' }) => (
  <div className="flex items-center gap-3 px-4 py-3 bg-white border border-[#f0f0f0] rounded-lg min-w-0 hover:border-[#d9d9d9] transition-colors">
    <div className={`w-8 h-8 ${iconBg} rounded-lg flex items-center justify-center shrink-0`}>
      {icon}
    </div>
    <div className="flex flex-col min-w-0">
      <span className="text-[12px] text-[rgba(0,0,0,0.45)] leading-none">{label}</span>
      <span className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] leading-tight truncate">{value}</span>
    </div>
  </div>
);

const InfluencerDetail: React.FC<InfluencerDetailProps> = ({ influencer, onBack }) => {
  const [showCampaigns, setShowCampaigns] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);

  const partnershipBrands = useMemo(() => {
    if (!influencer.partnerBrands) return [];
    return influencer.partnerBrands.map(logoUrl => {
      const monitored = BRANDS.find(b => b.logo === logoUrl);
      return {
        logo: monitored ? monitored.logo : logoUrl,
        name: monitored ? monitored.name : "Partner",
        isMonitored: !!monitored
      };
    });
  }, [influencer.partnerBrands]);

  const description = `Verified performance in ${influencer.categories.join(' & ')}. Known for audience resonance and commercial authenticity across native platforms.`;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative pb-8">
      {/* Campaign Modal */}
      {showCampaigns && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.45)]" onClick={() => setShowCampaigns(false)}></div>
          <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] relative animate-in zoom-in duration-200">
            <h3 className="text-[18px] font-semibold text-[rgba(0,0,0,0.88)] mb-5 flex items-center gap-2">
              <IconFolder className="text-[#1677ff]" size={20} /> Add to Campaign
            </h3>
            <div className="space-y-2 mb-6">
              {CAMPAIGNS.map(c => (
                <button
                  key={c.id}
                  onClick={() => { setSelectedCampaign(c.name); setShowCampaigns(false); }}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-[#f0f0f0] hover:border-[#1677ff] hover:bg-[#e6f4ff] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#fafafa] group-hover:bg-white flex items-center justify-center border border-[#f0f0f0] p-1.5">
                      <UI_LogoImage src={c.clientLogo} name={c.client} />
                    </div>
                    <div className="text-left">
                      <div className="text-[13px] font-medium text-[rgba(0,0,0,0.88)]">{c.name}</div>
                      <div className="text-[11px] text-[rgba(0,0,0,0.45)]">{c.client}</div>
                    </div>
                  </div>
                  <IconPlus size={16} className="text-[rgba(0,0,0,0.25)] group-hover:text-[#1677ff]" />
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowCampaigns(false)}
              className="w-full py-2 text-[rgba(0,0,0,0.45)] font-normal text-[14px] hover:text-[rgba(0,0,0,0.88)] rounded-lg border border-[#d9d9d9] hover:border-[rgba(0,0,0,0.88)] transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center gap-1.5 text-[rgba(0,0,0,0.65)] hover:text-[#1677ff] transition-all group">
          <IconArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-normal text-[14px]">Return</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowCampaigns(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-white border border-[#d9d9d9] text-[rgba(0,0,0,0.88)] rounded-lg font-normal text-[13px] hover:border-[#4096ff] hover:text-[#4096ff] transition-all"
          >
            <IconPlus size={16} className="text-[#1677ff]" />
            Add to Campaign
          </button>
          <button className="flex items-center gap-1.5 px-4 py-1.5 bg-[#1677ff] text-white rounded-lg font-normal text-[13px] hover:bg-[#4096ff] transition-all shadow-[0_2px_0_rgba(5,145,255,0.1)]">
            Export Report
            <IconExternalLink size={16} />
          </button>
        </div>
      </div>

      {/* ═══ PROFILE HEADER ═══ */}
      <div className="bg-white rounded-lg border border-[#f0f0f0] p-6 mb-4">
        <div className="flex items-start gap-6">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#f0f0f0]">
              <img src={influencer.avatar} alt={influencer.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Info + Partnerships underneath */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)] leading-none">{influencer.name}</h1>
              {influencer.isVerified && (
                <IconCircleCheck size={18} className="text-[#1677ff]" />
              )}
              <div className="flex gap-0.5 items-center">
                {influencer.locations.map((loc, idx) => (
                  <span key={idx} className="text-[16px] leading-none">{loc}</span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2">
              {influencer.categories.map(cat => (
                <span key={cat} className="px-2 py-0.5 bg-[#e6f4ff] text-[#1677ff] rounded-[4px] text-[11px] font-medium border border-[#91caff]">
                  {cat}
                </span>
              ))}
            </div>

            <p className="text-[rgba(0,0,0,0.65)] text-[14px] leading-relaxed max-w-xl mb-4">
              {description}
            </p>

            {/* PARTNERSHIPS — directly under description */}
            {partnershipBrands.length > 0 && (
              <div className="flex items-center gap-3 pt-3 border-t border-[#f5f5f5]">
                <span className="text-[12px] text-[rgba(0,0,0,0.45)] shrink-0 flex items-center gap-1">
                  <IconHeartHandshake size={14} />
                  Partners
                </span>
                <div className="flex items-center gap-2">
                  {partnershipBrands.map((brand, idx) => (
                    <div key={idx} className="relative group">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#f0f0f0] flex items-center justify-center p-1 hover:border-[#91caff] transition-colors cursor-pointer">
                        <UI_LogoImage src={brand.logo} name={brand.name} textClassName="text-[10px]" />
                      </div>
                      {brand.isMonitored && (
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#52c41a] rounded-full border border-white"></div>
                      )}
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-[rgba(0,0,0,0.85)] text-white text-[11px] rounded-[4px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {brand.name}
                        {brand.isMonitored && <span className="text-[#95de64] ml-1">(Monitored)</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Digital Footprint */}
          <div className="shrink-0 hidden lg:block bg-[#fafafa] rounded-lg p-4 border border-[#f0f0f0]">
            <span className="text-[11px] text-[rgba(0,0,0,0.45)] block mb-3 text-right">Digital Footprint</span>
            <div className="flex flex-col gap-2.5">
              {influencer.socials.map((social, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-end">
                  <UI_SocialIcon platform={social.platform} />
                  <div className="flex flex-col items-end min-w-[56px]">
                    <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] leading-none">{social.count}</span>
                    <span className="text-[10px] text-[rgba(0,0,0,0.25)]">reach</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ STATS BAR ═══ */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
        <StatCard
          icon={<IconSparkles size={15} className="text-[#1677ff]" />}
          label="Engagement"
          value={influencer.engagement}
          iconBg="bg-[#e6f4ff]"
        />
        <StatCard
          icon={<IconUsers size={15} className="text-[#52c41a]" />}
          label="Avg. Reach"
          value={influencer.avgReach}
          iconBg="bg-[#f6ffed]"
        />
        <StatCard
          icon={<IconCoin size={15} className="text-[#faad14]" />}
          label="EMV Index"
          value={influencer.mediaValue}
          iconBg="bg-[#fffbe6]"
        />
        <StatCard
          icon={<IconUpload size={15} className="text-[#eb2f96]" />}
          label="Content"
          value={String(influencer.socials.reduce((sum, s) => sum + s.posts, 0))}
          iconBg="bg-[#fff0f6]"
        />
        <StatCard
          icon={<IconTrendingUp size={15} className="text-[#ff4d4f]" />}
          label="Growth"
          value="+4.2%"
          iconBg="bg-[#fff2f0]"
        />
        <StatCard
          icon={<IconBolt size={15} className="text-[#722ed1]" />}
          label="Resonance"
          value="High"
          iconBg="bg-[#f9f0ff]"
        />
      </div>

      {/* ═══ ENGAGEMENT TRAJECTORY ═══ */}
      <div className="mb-4">
        <ApexPanel
          label="Performance Intelligence"
          title="Engagement Trajectory"
          value="4.8% PK"
          type="area"
          height={260}
          series={[{ name: 'Engagement', data: engagementTrajectoryData.map(item => item.value) }]}
          options={{
            xaxis: { categories: engagementTrajectoryData.map(item => item.month) },
            yaxis: { show: false },
            fill: {
              type: 'gradient',
              gradient: { shadeIntensity: 0.2, opacityFrom: 0.28, opacityTo: 0.02, stops: [0, 90, 100] }
            },
            tooltip: { y: { formatter: value => `${value}% engagement` } }
          }}
        />
      </div>

      {/* ═══ MIX AUDIT + WEEKLY DELTA ═══ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ApexPanel
          label="Vertical Distribution"
          title="Mix Audit"
          type="bar"
          series={[{ name: 'Content', data: mixAuditData.map(item => item.value) }]}
          options={{
            xaxis: { categories: mixAuditData.map(item => item.label) },
            plotOptions: { bar: { borderRadius: 5, columnWidth: '48%' } },
            tooltip: { y: { formatter: value => `${value} assets` } }
          }}
        />
        <ApexPanel
          label="Retention Metrics"
          title="Weekly Delta"
          type="bar"
          series={[{ name: 'Delta', data: weeklyDeltaData.map(item => item.value) }]}
          options={{
            colors: ['#13c2c2'],
            xaxis: { categories: weeklyDeltaData.map(item => item.label) },
            plotOptions: { bar: { borderRadius: 5, columnWidth: '52%' } },
            tooltip: { y: { formatter: value => `+${value}% retention` } }
          }}
        />
      </div>
    </div>
  );
};

export default InfluencerDetail;
