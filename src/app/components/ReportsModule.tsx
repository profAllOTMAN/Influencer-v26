import React, { useMemo, useState } from 'react';
import ApexPanel from './ApexPanel';
import { BRANDS, CAMPAIGNS, INFLUENCERS, MEDIA_ITEMS } from './constants';
import { PLATFORM_META, UI_LogoImage } from './DesignSystem';
import {
  IconChartBar,
  IconCheck,
  IconDownload,
  IconFileAnalytics,
  IconFileTypePdf,
  IconFilter,
  IconPresentation,
  IconSparkles
} from '@tabler/icons-react';

const reportSources = [
  'Campaigns', 'Brands', 'Influencers', 'Media collections', 'Hashtags', 'Keywords',
  'Mentions', 'Competitors', 'Custom searches', 'Dashboards', 'Saved views', 'Filtered dataset'
];

const reportSections = [
  'Executive Summary', 'Selected KPIs', 'Performance metrics', 'Charts and visualizations',
  'AI-generated insights', 'Trends', 'Top-performing entities', 'Audience insights',
  'Geographic breakdown', 'Platform distribution', 'Content analysis', 'Sentiment analysis',
  'Engagement metrics', 'Recommendations', 'Custom notes'
];

const savedTemplates = ['Campaign Performance Board', 'Brand Intelligence Snapshot', 'Creator Media Audit'];

const formatCompact = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(value);
};

const ReportsModule: React.FC = () => {
  const [source, setSource] = useState('Campaigns');
  const [template, setTemplate] = useState(savedTemplates[0]);
  const [sections, setSections] = useState<string[]>(reportSections.slice(0, 11));
  const [campaignId, setCampaignId] = useState('all');
  const [brandId, setBrandId] = useState('all');
  const [platform, setPlatform] = useState('all');
  const [sentiment, setSentiment] = useState('all');
  const [dateRange, setDateRange] = useState('Last 30 days');

  const filteredMedia = useMemo(() => MEDIA_ITEMS.filter(item => (
    (campaignId === 'all' || item.campaignId === campaignId) &&
    (brandId === 'all' || item.brandId === brandId) &&
    (platform === 'all' || item.platform === platform)
  )), [brandId, campaignId, platform]);

  const selectedBrand = BRANDS.find(brand => brand.id === brandId);
  const selectedCampaign = CAMPAIGNS.find(campaign => campaign.id === campaignId);
  const totalReach = filteredMedia.reduce((sum, item) => sum + item.reach, 0);
  const engagement = filteredMedia.reduce((sum, item) => sum + item.engagement, 0);
  const reportName = `${source} Intelligence Report`;
  const platformData = Object.keys(PLATFORM_META).map(item => ({
    label: PLATFORM_META[item as keyof typeof PLATFORM_META].label,
    value: filteredMedia.filter(media => media.platform === item).length
  })).filter(item => item.value > 0);

  const toggleSection = (section: string) => {
    setSections(prev => prev.includes(section) ? prev.filter(item => item !== section) : [...prev, section]);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
      <div className="bg-white border border-[#f0f0f0] rounded-lg p-5 mb-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <span className="text-[12px] text-[#1677ff] flex items-center gap-1 mb-1"><IconFileAnalytics size={14} /> Intelligence Reports</span>
            <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)]">{reportName}</h1>
            <p className="text-[14px] text-[rgba(0,0,0,0.45)] mt-1 max-w-3xl">
              Generate polished reports from campaigns, brands, influencers, media collections, keywords, mentions, competitors, dashboards, saved views, and filtered datasets.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#d9d9d9] rounded-lg text-[13px] hover:border-[#1677ff] hover:text-[#1677ff] transition-all">
              <IconFileTypePdf size={16} />
              Export PDF
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#d9d9d9] rounded-lg text-[13px] hover:border-[#1677ff] hover:text-[#1677ff] transition-all">
              <IconPresentation size={16} />
              Export PPTX
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-[#1677ff] text-white rounded-lg text-[13px] hover:bg-[#4096ff] transition-all">
              <IconDownload size={16} />
              Generate
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-4">
        <aside className="space-y-4">
          <section className="bg-white border border-[#f0f0f0] rounded-lg p-4">
            <h2 className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-3">Report Builder</h2>
            <div className="space-y-3">
              <label className="block">
                <span className="text-[12px] text-[rgba(0,0,0,0.45)] block mb-1">Data source</span>
                <select value={source} onChange={event => setSource(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px] outline-none focus:border-[#1677ff]">
                  {reportSources.map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-[12px] text-[rgba(0,0,0,0.45)] block mb-1">Template</span>
                <select value={template} onChange={event => setTemplate(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px] outline-none focus:border-[#1677ff]">
                  {savedTemplates.map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-[12px] text-[rgba(0,0,0,0.45)] block mb-1">Date range</span>
                <select value={dateRange} onChange={event => setDateRange(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px] outline-none focus:border-[#1677ff]">
                  {['Last 7 days', 'Last 30 days', 'Quarter to date', 'Custom range'].map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
          </section>

          <section className="bg-white border border-[#f0f0f0] rounded-lg p-4">
            <h2 className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-3 flex items-center gap-2"><IconFilter size={15} className="text-[#1677ff]" /> Filters</h2>
            <div className="space-y-3">
              <select value={campaignId} onChange={event => setCampaignId(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]"><option value="all">All campaigns</option>{CAMPAIGNS.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
              <select value={brandId} onChange={event => setBrandId(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]"><option value="all">All brands</option>{BRANDS.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
              <select value={platform} onChange={event => setPlatform(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]"><option value="all">All platforms</option>{Object.entries(PLATFORM_META).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}</select>
              <select value={sentiment} onChange={event => setSentiment(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">{['all', 'positive', 'neutral', 'negative'].map(item => <option key={item}>{item === 'all' ? 'All sentiment' : item}</option>)}</select>
            </div>
          </section>

          <section className="bg-white border border-[#f0f0f0] rounded-lg p-4">
            <h2 className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-3">Sections</h2>
            <div className="grid grid-cols-1 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
              {reportSections.map(section => (
                <button key={section} onClick={() => toggleSection(section)} className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-[12px] transition-all ${sections.includes(section) ? 'bg-[#e6f4ff] border-[#91caff] text-[#1677ff]' : 'bg-white border-[#f0f0f0] text-[rgba(0,0,0,0.65)] hover:border-[#d9d9d9]'}`}>
                  {section}
                  {sections.includes(section) && <IconCheck size={14} />}
                </button>
              ))}
            </div>
          </section>
        </aside>

        <main className="space-y-4">
          <section className="bg-white border border-[#f0f0f0] rounded-lg p-6">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="text-[12px] text-[#1677ff] block mb-1">{template}</span>
                <h2 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)]">Executive Summary</h2>
                <p className="text-[14px] text-[rgba(0,0,0,0.65)] mt-2 max-w-3xl">
                  AI summary: {selectedCampaign?.name || selectedBrand?.name || 'The selected dataset'} shows strong cross-platform performance with {formatCompact(totalReach)} reach, {formatCompact(engagement)} engagements, and the clearest lift coming from creator-led short-form content.
                </p>
              </div>
              {selectedBrand && <div className="w-14 h-14 rounded-lg border border-[#f0f0f0] p-2"><UI_LogoImage src={selectedBrand.logo} name={selectedBrand.name} /></div>}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[['Reach', formatCompact(totalReach)], ['Engagement', formatCompact(engagement)], ['Media Assets', String(filteredMedia.length)], ['Sections', String(sections.length)]].map(([label, value]) => (
                <div key={label} className="p-4 rounded-lg bg-[#fafafa] border border-[#f0f0f0]">
                  <div className="text-[12px] text-[rgba(0,0,0,0.45)]">{label}</div>
                  <div className="text-[20px] font-semibold text-[rgba(0,0,0,0.88)]">{value}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <div className="xl:col-span-2">
              <ApexPanel
                label="Report Chart"
                title="Performance Trend"
                type="area"
                value={formatCompact(engagement)}
                series={[{ name: 'Engagement', data: [18, 24, 31, 46, 58, 72, 86].map(item => item * Math.max(filteredMedia.length, 1)) }]}
                options={{
                  xaxis: { categories: ['D1', 'D5', 'D10', 'D15', 'D20', 'D25', 'D30'] },
                  fill: { type: 'gradient', gradient: { opacityFrom: 0.26, opacityTo: 0.03 } }
                }}
              />
            </div>
            <ApexPanel
              label="Platform Distribution"
              title="Included Media"
              type="donut"
              series={platformData.map(item => item.value)}
              options={{ labels: platformData.map(item => item.label), legend: { position: 'bottom' }, plotOptions: { pie: { donut: { size: '68%' } } } }}
            />
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['AI Insights', 'Recommendations', 'Custom Notes'].map((title, index) => (
              <div key={title} className="bg-white border border-[#f0f0f0] rounded-lg p-5">
                <h3 className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] flex items-center gap-2 mb-3">{index === 0 ? <IconSparkles size={15} className="text-[#1677ff]" /> : <IconChartBar size={15} className="text-[#1677ff]" />}{title}</h3>
                <p className="text-[13px] text-[rgba(0,0,0,0.65)] leading-relaxed">
                  {index === 0 && 'Short-form video is outperforming static content, with stronger creator-brand affinity on Instagram and TikTok.'}
                  {index === 1 && 'Prioritize top creators, reuse high-performing hooks, and export comparison charts into the final board.'}
                  {index === 2 && 'Add analyst commentary, client context, or recurring reporting instructions before export.'}
                </p>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReportsModule;
