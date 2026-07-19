import React, { useMemo, useState } from 'react';
import ApexPanel from './ApexPanel';
import { BRANDS, CAMPAIGNS, INFLUENCERS, MEDIA_ITEMS } from './constants';
import { UI_LogoImage } from './DesignSystem';
import {
  IconBrain,
  IconChartDots,
  IconDeviceFloppy,
  IconFileAnalytics,
  IconGitCompare,
  IconPlayerPlay,
  IconSparkles,
  IconTrophy
} from '@tabler/icons-react';

type ComparatorType = 'campaign' | 'brand' | 'influencer' | 'platform' | 'custom';

const formatCompact = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(Math.round(value));
};

const platformOptions = ['instagram', 'tiktok', 'youtube', 'facebook', 'snapchat', 'x'];

const ComparatorModule: React.FC = () => {
  const [type, setType] = useState<ComparatorType>('brand');
  const [entityA, setEntityA] = useState('b1');
  const [entityB, setEntityB] = useState('b3');
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [moreCreators, setMoreCreators] = useState(10);
  const [removedPlatform, setRemovedPlatform] = useState('instagram');
  const [scenario, setScenario] = useState('Add creators');

  const options = useMemo(() => {
    if (type === 'campaign') return CAMPAIGNS.map(item => ({ id: item.id, name: item.name, logo: item.clientLogo }));
    if (type === 'influencer') return INFLUENCERS.map(item => ({ id: item.id, name: item.name, logo: item.avatar }));
    if (type === 'platform') return platformOptions.map(item => ({ id: item, name: item, logo: '' }));
    return BRANDS.map(item => ({ id: item.id, name: item.name, logo: item.logo }));
  }, [type]);

  const metrics = useMemo(() => {
    const build = (id: string) => {
      const media = MEDIA_ITEMS.filter(item => (
        type === 'brand' ? item.brandId === id :
        type === 'campaign' ? item.campaignId === id :
        type === 'influencer' ? item.influencerId === id :
        type === 'platform' ? item.platform === id :
        item.brandId === id
      ));
      const reach = media.reduce((sum, item) => sum + item.reach, 0);
      const engagement = media.reduce((sum, item) => sum + item.engagement, 0);
      const value = media.reduce((sum, item) => sum + item.value, 0);
      return {
        reach,
        engagement,
        value,
        assets: media.length,
        strength: Math.round((engagement / Math.max(reach, 1)) * 10000) / 100
      };
    };
    return { a: build(entityA), b: build(entityB) };
  }, [entityA, entityB, type]);

  const selectedA = options.find(item => item.id === entityA) || options[0];
  const selectedB = options.find(item => item.id === entityB) || options[1] || options[0];
  const projectedReach = Math.round(metrics.a.reach * (1 + moreCreators * 0.045) * (scenario === 'Remove platform' ? 0.82 : 1));
  const confidence = Math.min(94, 64 + moreCreators);
  const winner = metrics.a.engagement >= metrics.b.engagement ? selectedA : selectedB;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
      <div className="bg-white border border-[#f0f0f0] rounded-lg p-5 mb-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <span className="text-[12px] text-[#1677ff] flex items-center gap-1 mb-1"><IconGitCompare size={14} /> Comparator Intelligence</span>
            <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)]">Compare, Simulate, Report</h1>
            <p className="text-[14px] text-[rgba(0,0,0,0.45)] mt-1 max-w-3xl">
              Compare campaigns, brands, influencers, hashtags, keywords, platforms, media collections, time periods, and custom groups with AI-assisted differences.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-[#d9d9d9] rounded-lg text-[13px] hover:border-[#1677ff] hover:text-[#1677ff] transition-all">
              <IconDeviceFloppy size={16} />
              Save config
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-[#1677ff] text-white rounded-lg text-[13px] hover:bg-[#4096ff] transition-all">
              <IconFileAnalytics size={16} />
              Generate report
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-4">
        <aside className="space-y-4">
          <section className="bg-white border border-[#f0f0f0] rounded-lg p-4">
            <h2 className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-3">Comparison Setup</h2>
            <div className="space-y-3">
              <select value={type} onChange={event => { setType(event.target.value as ComparatorType); setEntityA(''); setEntityB(''); }} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">
                <option value="campaign">Campaign vs Campaign</option>
                <option value="brand">Brand vs Brand</option>
                <option value="influencer">Influencer vs Influencer</option>
                <option value="platform">Platform vs Platform</option>
                <option value="custom">Custom entity groups</option>
              </select>
              <select value={entityA || options[0]?.id} onChange={event => setEntityA(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">
                {options.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
              <select value={entityB || options[1]?.id || options[0]?.id} onChange={event => setEntityB(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">
                {options.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
              <select value={dateRange} onChange={event => setDateRange(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">
                {['Last 7 days', 'Last 30 days', 'Quarter to date', 'Custom range'].map(item => <option key={item}>{item}</option>)}
              </select>
            </div>
          </section>

          <section className="bg-white border border-[#f0f0f0] rounded-lg p-4">
            <h2 className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] mb-3 flex items-center gap-2"><IconPlayerPlay size={15} className="text-[#1677ff]" /> Simulation Mode</h2>
            <div className="space-y-3">
              <select value={scenario} onChange={event => setScenario(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">
                <option>Add creators</option>
                <option>Remove platform</option>
                <option>Shift platform mix</option>
                <option>New influencer combination</option>
              </select>
              <label className="block">
                <span className="text-[12px] text-[rgba(0,0,0,0.45)] block mb-1">Additional creators: {moreCreators}</span>
                <input type="range" min="0" max="25" value={moreCreators} onChange={event => setMoreCreators(Number(event.target.value))} className="w-full" />
              </label>
              <select value={removedPlatform} onChange={event => setRemovedPlatform(event.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] bg-white text-[13px]">
                {platformOptions.map(item => <option key={item}>{item}</option>)}
              </select>
              <div className="p-3 rounded-lg bg-[#e6f4ff] border border-[#91caff]">
                <div className="text-[11px] text-[#1677ff]">Projected reach</div>
                <div className="text-[20px] font-semibold text-[rgba(0,0,0,0.88)]">{formatCompact(projectedReach)}</div>
                <div className="text-[11px] text-[rgba(0,0,0,0.45)]">Confidence {confidence}% based on historical platform mix; removing {removedPlatform} adjusts delivery risk.</div>
              </div>
            </div>
          </section>
        </aside>

        <main className="space-y-4">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[selectedA, selectedB].map((entity, index) => {
              const metric = index === 0 ? metrics.a : metrics.b;
              return (
                <div key={`${entity?.id}-${index}`} className="bg-white border border-[#f0f0f0] rounded-lg p-5">
                  <div className="flex items-center gap-3 mb-4">
                    {entity?.logo ? <div className="w-12 h-12 rounded-lg border border-[#f0f0f0] p-2"><UI_LogoImage src={entity.logo} name={entity.name} /></div> : <div className="w-12 h-12 rounded-lg border border-[#f0f0f0] bg-[#fafafa] flex items-center justify-center text-[12px] font-semibold text-[#1677ff]">{entity?.name.slice(0, 2).toUpperCase()}</div>}
                    <div>
                      <div className="text-[12px] text-[#1677ff]">Entity {index === 0 ? 'A' : 'B'}</div>
                      <h2 className="text-[18px] font-semibold text-[rgba(0,0,0,0.88)] capitalize">{entity?.name}</h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[['Reach', formatCompact(metric.reach)], ['Engagement', formatCompact(metric.engagement)], ['Value', `$${formatCompact(metric.value)}`], ['Assets', String(metric.assets)]].map(([label, value]) => (
                      <div key={label} className="p-3 rounded-lg bg-[#fafafa] border border-[#f0f0f0]">
                        <div className="text-[11px] text-[rgba(0,0,0,0.45)]">{label}</div>
                        <div className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)]">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <div className="xl:col-span-2">
              <ApexPanel
                label="Interactive Comparison"
                title="KPI Differences"
                type="bar"
                series={[
                  { name: selectedA?.name || 'A', data: [metrics.a.reach, metrics.a.engagement, metrics.a.value, metrics.a.assets] },
                  { name: selectedB?.name || 'B', data: [metrics.b.reach, metrics.b.engagement, metrics.b.value, metrics.b.assets] }
                ]}
                options={{
                  xaxis: { categories: ['Reach', 'Eng.', 'Value', 'Assets'] },
                  yaxis: { labels: { formatter: value => formatCompact(value) } },
                  plotOptions: { bar: { borderRadius: 5, columnWidth: '48%' } },
                  tooltip: { y: { formatter: value => formatCompact(value) } }
                }}
              />
            </div>
            <ApexPanel
              label="Simulation"
              title="Projected Outcome"
              type="radialBar"
              height={260}
              series={[confidence]}
              options={{ labels: ['Confidence'], plotOptions: { radialBar: { hollow: { size: '62%' }, dataLabels: { value: { formatter: value => `${value}%` } } } } }}
            />
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#f0f0f0] rounded-lg p-5">
              <h3 className="text-[14px] font-semibold flex items-center gap-2 mb-3"><IconTrophy size={15} className="text-[#faad14]" /> Winner</h3>
              <p className="text-[13px] text-[rgba(0,0,0,0.65)]">{winner?.name} leads on engagement for {dateRange}, with stronger content efficiency and higher audience response.</p>
            </div>
            <div className="bg-white border border-[#f0f0f0] rounded-lg p-5">
              <h3 className="text-[14px] font-semibold flex items-center gap-2 mb-3"><IconBrain size={15} className="text-[#1677ff]" /> AI Differences</h3>
              <p className="text-[13px] text-[rgba(0,0,0,0.65)]">Strengths cluster around reach scale, creator fit, and platform concentration. Weaknesses appear where asset volume is low.</p>
            </div>
            <div className="bg-white border border-[#f0f0f0] rounded-lg p-5">
              <h3 className="text-[14px] font-semibold flex items-center gap-2 mb-3"><IconSparkles size={15} className="text-[#52c41a]" /> Recommended Scenario</h3>
              <p className="text-[13px] text-[rgba(0,0,0,0.65)]">Add {moreCreators} creators, preserve the best-performing platform, and export this comparison into a board report.</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ComparatorModule;
