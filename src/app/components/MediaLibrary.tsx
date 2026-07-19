import React, { useMemo, useState } from 'react';
import { BRANDS, CAMPAIGNS, INFLUENCERS, MEDIA_ITEMS } from './constants';
import { MediaType, PlatformType } from './types';
import { PLATFORM_META, UI_LogoImage, UI_SocialIcon } from './DesignSystem';
import ApexPanel from './ApexPanel';
import { IconCalendar, IconFilter, IconSearch, IconTrendingUp, IconVideo } from '@tabler/icons-react';

const formatCompact = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(value);
};

const mediaTypes: Array<MediaType | 'all'> = ['all', 'post', 'story', 'reel', 'short', 'video', 'carousel'];
const platforms: Array<PlatformType | 'all'> = ['all', 'instagram', 'tiktok', 'youtube', 'facebook', 'snapchat', 'x'];

const MediaLibrary: React.FC = () => {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState<PlatformType | 'all'>('all');
  const [type, setType] = useState<MediaType | 'all'>('all');
  const [brandId, setBrandId] = useState('all');
  const [campaignId, setCampaignId] = useState('all');
  const [influencerId, setInfluencerId] = useState('all');
  const [minEngagement, setMinEngagement] = useState(0);

  const filteredMedia = useMemo(() => MEDIA_ITEMS.filter(item => {
    const influencer = INFLUENCERS.find(inf => inf.id === item.influencerId);
    const brand = BRANDS.find(currentBrand => currentBrand.id === item.brandId);
    const campaign = CAMPAIGNS.find(currentCampaign => currentCampaign.id === item.campaignId);
    const text = `${item.caption} ${influencer?.name} ${brand?.name} ${campaign?.name}`.toLowerCase();
    return (
      (platform === 'all' || item.platform === platform) &&
      (type === 'all' || item.type === type) &&
      (brandId === 'all' || item.brandId === brandId) &&
      (campaignId === 'all' || item.campaignId === campaignId) &&
      (influencerId === 'all' || item.influencerId === influencerId) &&
      item.engagement >= minEngagement &&
      text.includes(query.toLowerCase())
    );
  }), [brandId, campaignId, influencerId, minEngagement, platform, query, type]);

  const totalReach = filteredMedia.reduce((sum, item) => sum + item.reach, 0);
  const totalEngagement = filteredMedia.reduce((sum, item) => sum + item.engagement, 0);
  const platformMix = platforms.filter(item => item !== 'all').map(currentPlatform => ({
    label: PLATFORM_META[currentPlatform].label,
    value: filteredMedia.filter(item => item.platform === currentPlatform).length
  })).filter(item => item.value > 0);
  const engagementByType = mediaTypes.filter(item => item !== 'all').map(currentType => ({
    label: currentType,
    value: filteredMedia.filter(item => item.type === currentType).reduce((sum, item) => sum + item.engagement, 0)
  })).filter(item => item.value > 0);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
      <div className="bg-white rounded-lg border border-[#f0f0f0] p-5 mb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-[12px] text-[#1677ff] block mb-0.5">Scraped Content Library</span>
            <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)]">Media Intelligence</h1>
            <p className="text-[14px] text-[rgba(0,0,0,0.45)] mt-1">Search and audit collected posts, stories, reels, shorts, videos, and campaign assets.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 min-w-[360px]">
            <div className="p-3 rounded-lg border border-[#f0f0f0] bg-[#fafafa]">
              <div className="text-[11px] text-[rgba(0,0,0,0.45)]">Assets</div>
              <div className="text-[18px] font-semibold text-[rgba(0,0,0,0.88)]">{filteredMedia.length}</div>
            </div>
            <div className="p-3 rounded-lg border border-[#f0f0f0] bg-[#fafafa]">
              <div className="text-[11px] text-[rgba(0,0,0,0.45)]">Reach</div>
              <div className="text-[18px] font-semibold text-[#1677ff]">{formatCompact(totalReach)}</div>
            </div>
            <div className="p-3 rounded-lg border border-[#f0f0f0] bg-[#fafafa]">
              <div className="text-[11px] text-[rgba(0,0,0,0.45)]">Engagement</div>
              <div className="text-[18px] font-semibold text-[#52c41a]">{formatCompact(totalEngagement)}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <IconFilter size={15} className="text-[#1677ff]" />
          <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">Filters</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          <label className="relative">
            <IconSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(0,0,0,0.25)]" />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search captions, talent, brands..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#d9d9d9] text-[13px] outline-none focus:border-[#1677ff]" />
          </label>
          <select value={platform} onChange={event => setPlatform(event.target.value as PlatformType | 'all')} className="px-3 py-2 rounded-lg border border-[#d9d9d9] text-[13px] bg-white outline-none focus:border-[#1677ff]">
            {platforms.map(item => <option key={item} value={item}>{item === 'all' ? 'All platforms' : PLATFORM_META[item].label}</option>)}
          </select>
          <select value={type} onChange={event => setType(event.target.value as MediaType | 'all')} className="px-3 py-2 rounded-lg border border-[#d9d9d9] text-[13px] bg-white outline-none focus:border-[#1677ff]">
            {mediaTypes.map(item => <option key={item} value={item}>{item === 'all' ? 'All media types' : item}</option>)}
          </select>
          <select value={brandId} onChange={event => setBrandId(event.target.value)} className="px-3 py-2 rounded-lg border border-[#d9d9d9] text-[13px] bg-white outline-none focus:border-[#1677ff]">
            <option value="all">All brands</option>
            {BRANDS.map(brand => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
          </select>
          <select value={campaignId} onChange={event => setCampaignId(event.target.value)} className="px-3 py-2 rounded-lg border border-[#d9d9d9] text-[13px] bg-white outline-none focus:border-[#1677ff]">
            <option value="all">All campaigns</option>
            {CAMPAIGNS.map(campaign => <option key={campaign.id} value={campaign.id}>{campaign.name}</option>)}
          </select>
          <select value={influencerId} onChange={event => setInfluencerId(event.target.value)} className="px-3 py-2 rounded-lg border border-[#d9d9d9] text-[13px] bg-white outline-none focus:border-[#1677ff]">
            <option value="all">All influencers</option>
            {INFLUENCERS.map(influencer => <option key={influencer.id} value={influencer.id}>{influencer.name}</option>)}
          </select>
          <label className="flex items-center gap-3 px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white">
            <IconTrendingUp size={15} className="text-[#1677ff]" />
            <span className="text-[12px] text-[rgba(0,0,0,0.45)] shrink-0">Min Eng.</span>
            <input type="range" min="0" max="70000" step="5000" value={minEngagement} onChange={event => setMinEngagement(Number(event.target.value))} className="w-full" />
            <span className="text-[12px] font-semibold text-[rgba(0,0,0,0.88)] w-10 text-right">{formatCompact(minEngagement)}</span>
          </label>
          <button onClick={() => { setQuery(''); setPlatform('all'); setType('all'); setBrandId('all'); setCampaignId('all'); setInfluencerId('all'); setMinEngagement(0); }} className="px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px] text-[rgba(0,0,0,0.65)] hover:border-[#1677ff] hover:text-[#1677ff] transition-all">
            Reset filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        <div className="xl:col-span-2">
          <ApexPanel
            label="Filtered Performance"
            title="Engagement by Media Type"
            type="bar"
            series={[{ name: 'Engagement', data: engagementByType.map(item => item.value) }]}
            options={{
              xaxis: { categories: engagementByType.map(item => item.label) },
              yaxis: { labels: { formatter: value => formatCompact(value) } },
              plotOptions: { bar: { borderRadius: 5, columnWidth: '45%' } },
              tooltip: { y: { formatter: value => `${formatCompact(value)} engagements` } }
            }}
          />
        </div>
        <ApexPanel
          label="Inventory Mix"
          title="Platform Share"
          type="donut"
          height={240}
          series={platformMix.map(item => item.value)}
          options={{ labels: platformMix.map(item => item.label), legend: { position: 'bottom' }, plotOptions: { pie: { donut: { size: '68%' } } } }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
        {filteredMedia.map(item => {
          const influencer = INFLUENCERS.find(inf => inf.id === item.influencerId);
          const brand = BRANDS.find(currentBrand => currentBrand.id === item.brandId);
          const campaign = CAMPAIGNS.find(currentCampaign => currentCampaign.id === item.campaignId);
          return (
            <article key={item.id} className="bg-white border border-[#f0f0f0] rounded-lg overflow-hidden hover:border-[#1677ff] hover:shadow-[0_1px_2px_-2px_rgba(0,0,0,0.16),0_3px_6px_0_rgba(0,0,0,0.12)] transition-all">
              <div className="p-4 border-b border-[#f0f0f0] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <UI_SocialIcon platform={item.platform} />
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)] truncate">{influencer?.name}</div>
                    <div className="text-[11px] text-[rgba(0,0,0,0.45)] flex items-center gap-1">
                      <IconCalendar size={11} />
                      {item.publishedAt}
                    </div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-[4px] border border-[#91caff] bg-[#e6f4ff] text-[#1677ff] text-[11px] font-medium capitalize">{item.type}</span>
              </div>
              <div className="aspect-[16/9] bg-[#fafafa] relative overflow-hidden">
                <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
                <div className="absolute left-3 bottom-3 flex items-center gap-2 px-2 py-1 rounded bg-white/95 border border-[#f0f0f0]">
                  <IconVideo size={13} className="text-[#1677ff]" />
                  <span className="text-[11px] font-medium text-[rgba(0,0,0,0.65)] capitalize">{PLATFORM_META[item.platform].label}</span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[13px] text-[rgba(0,0,0,0.88)] leading-relaxed mb-3">{item.caption}</p>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded bg-white border border-[#f0f0f0] p-1">
                      {brand && <UI_LogoImage src={brand.logo} name={brand.name} textClassName="text-[8px]" />}
                    </div>
                    <div className="text-[12px] text-[rgba(0,0,0,0.65)] truncate">{brand?.name}</div>
                  </div>
                  <div className="text-[12px] text-[rgba(0,0,0,0.45)] truncate">{campaign?.name}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#f5f5f5]">
                  <div><div className="text-[11px] text-[rgba(0,0,0,0.45)]">Reach</div><div className="text-[13px] font-semibold">{formatCompact(item.reach)}</div></div>
                  <div><div className="text-[11px] text-[rgba(0,0,0,0.45)]">Eng.</div><div className="text-[13px] font-semibold text-[#52c41a]">{formatCompact(item.engagement)}</div></div>
                  <div><div className="text-[11px] text-[rgba(0,0,0,0.45)]">Value</div><div className="text-[13px] font-semibold text-[#1677ff]">${formatCompact(item.value)}</div></div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default MediaLibrary;
