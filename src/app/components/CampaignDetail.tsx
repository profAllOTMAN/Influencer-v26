import React from 'react';
import { Campaign, Influencer } from './types';
import { INFLUENCERS } from './constants';
import InfluencerCard from './InfluencerCard';
import { UI_LogoImage } from './DesignSystem';
import ApexPanel from './ApexPanel';
import {
  IconArrowLeft,
  IconTrendingUp,
  IconUsers,
  IconChartBar
} from '@tabler/icons-react';

interface CampaignDetailProps {
  campaign: Campaign;
  onBack: () => void;
  onInfluencerClick?: (inf: Influencer) => void;
}

const CampaignDetail: React.FC<CampaignDetailProps> = ({ campaign, onBack, onInfluencerClick }) => {
  const campaignTalent = INFLUENCERS.slice(0, 3);
  const funnelData = [campaign.influencerCount * 4, campaign.influencerCount * 3, campaign.influencerCount * 2, campaign.influencerCount];
  const roiData = [62, 74, 88, 96, 112, 124];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center gap-1.5 text-[rgba(0,0,0,0.65)] hover:text-[#1677ff] transition-all group">
          <IconArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-normal text-[14px]">Return to Campaigns</span>
        </button>
      </div>

      <div className="bg-white rounded-lg border border-[#f0f0f0] p-6 mb-8 flex flex-col md:flex-row gap-8">
        <div className="w-24 h-24 rounded-xl bg-white border border-[#f0f0f0] flex items-center justify-center p-5 shrink-0">
          <UI_LogoImage src={campaign.clientLogo} name={campaign.client} textClassName="text-[18px]" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-[#e6f4ff] text-[#1677ff] rounded-[4px] text-[11px] font-medium border border-[#91caff]">{campaign.category}</span>
            {campaign.status === 'active' && (
              <div className="flex items-center gap-1 px-2 py-0.5 bg-[#f6ffed] text-[#52c41a] rounded-[4px] text-[11px] font-medium border border-[#b7eb8f]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#52c41a] animate-pulse"></span>
                Live
              </div>
            )}
          </div>
          <h1 className="text-[24px] font-semibold text-[rgba(0,0,0,0.88)] leading-tight mb-1">{campaign.name}</h1>
          <p className="text-[rgba(0,0,0,0.45)] text-[14px]">Strategic campaign for <span className="text-[rgba(0,0,0,0.65)] font-medium">{campaign.client}</span></p>

          <div className="grid grid-cols-4 gap-6 mt-6 pt-6 border-t border-[#f5f5f5]">
            <div className="flex flex-col">
              <span className="text-[12px] text-[rgba(0,0,0,0.45)] mb-0.5">Talent</span>
              <span className="text-[20px] font-semibold text-[rgba(0,0,0,0.88)]">{campaign.influencerCount}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] text-[rgba(0,0,0,0.45)] mb-0.5">Total Reach</span>
              <span className="text-[20px] font-semibold text-[rgba(0,0,0,0.88)]">{campaign.totalReach}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] text-[rgba(0,0,0,0.45)] mb-0.5">Engagement</span>
              <span className="text-[20px] font-semibold text-[#1677ff]">{campaign.totalEngagement}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] text-[rgba(0,0,0,0.45)] mb-0.5">Media Value</span>
              <span className="text-[20px] font-semibold text-[#52c41a]">{campaign.totalValue}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] mb-4 flex items-center gap-2">
          <IconUsers className="text-[#1677ff]" size={18} /> Participating Talent
        </h2>
        <div className="flex flex-col gap-1">
          {campaignTalent.map(inf => (
            <InfluencerCard key={inf.id} influencer={inf} onClick={onInfluencerClick} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ApexPanel
          label="Conversion Funnel"
          title="Campaign Media Flow"
          type="bar"
          series={[{ name: 'Assets', data: funnelData }]}
          options={{
            xaxis: { categories: ['Scraped', 'Qualified', 'Matched', 'Reported'] },
            plotOptions: { bar: { borderRadius: 5, horizontal: true } },
            tooltip: { y: { formatter: value => `${value} assets` } }
          }}
        />
        <ApexPanel
          label="ROI Projection"
          title="Value Trend"
          type="area"
          value={campaign.totalValue}
          series={[{ name: 'Projected ROI', data: roiData }]}
          options={{
            colors: ['#52c41a'],
            xaxis: { categories: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'] },
            fill: { type: 'gradient', gradient: { opacityFrom: 0.26, opacityTo: 0.03 } },
            tooltip: { y: { formatter: value => `$${value}K projected` } }
          }}
        />
      </div>
    </div>
  );
}

export default CampaignDetail;
