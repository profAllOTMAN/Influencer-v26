import React, { useState, useRef, useEffect } from 'react';
import { LOGOS, BRANDS } from './constants';
import { Campaign, Brand } from './types';
import { UI_Stat, UI_IconBox, UI_LogoImage, UI_AvatarStack, UI_Card } from './DesignSystem';
import {
  IconFolder,
  IconDotsVertical,
  IconPlus,
  IconX,
  IconEdit,
  IconTrash,
  IconArrowsMove,
  IconLayoutGrid,
  IconList,
  IconHash,
  IconAt,
  IconSearch,
  IconTarget,
  IconCheck,
  IconChevronDown
} from '@tabler/icons-react';

interface DashboardCampaignProps {
  campaigns: Campaign[];
  onCampaignClick?: (campaign: Campaign) => void;
  onUpdateCampaign?: (campaign: Campaign) => void;
  onCreateCampaign?: (campaign: Campaign) => void;
  onDeleteCampaign?: (id: string) => void;
}

const CampaignMenu: React.FC<{ onEdit: () => void; onDelete: () => void; onClose: () => void }> = ({ onEdit, onDelete, onClose }) => {
  return (
    <div className="absolute right-0 mt-1 w-44 bg-white border border-[#f0f0f0] rounded-lg shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12)] py-1 z-30 animate-in fade-in zoom-in duration-200">
      <button
        onClick={(e) => { e.stopPropagation(); onEdit(); onClose(); }}
        className="w-full px-3 py-2 text-left text-[13px] font-normal text-[rgba(0,0,0,0.88)] hover:bg-[#e6f4ff] flex items-center gap-2 transition-colors"
      >
        <IconEdit size={14} className="text-[rgba(0,0,0,0.45)]" /> Edit Campaign
      </button>
      <button className="w-full px-3 py-2 text-left text-[13px] font-normal text-[rgba(0,0,0,0.88)] hover:bg-[#e6f4ff] flex items-center gap-2 transition-colors">
        <IconArrowsMove size={14} className="text-[rgba(0,0,0,0.45)]" /> Move Folder
      </button>
      <div className="h-px bg-[#f0f0f0] my-0.5"></div>
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(); onClose(); }}
        className="w-full px-3 py-2 text-left text-[13px] font-normal text-[#ff4d4f] hover:bg-[#fff2f0] flex items-center gap-2 transition-colors"
      >
        <IconTrash size={14} /> Delete Folder
      </button>
    </div>
  );
};

const CreateEditCampaignModal: React.FC<{
  campaign?: Campaign;
  isOpen: boolean;
  onClose: () => void;
  onSave: (campaign: Campaign) => void;
}> = ({ campaign, isOpen, onClose, onSave }) => {
  const [name, setName] = useState(campaign?.name || '');
  const [client, setClient] = useState(campaign?.client || '');
  const [category, setCategory] = useState(campaign?.category || 'Lifestyle');
  const [hashtags, setHashtags] = useState(campaign?.trackingParams?.hashtags.join(', ') || '');
  const [mentions, setMentions] = useState(campaign?.trackingParams?.mentions.join(', ') || '');
  const [keywords, setKeywords] = useState(campaign?.trackingParams?.keywords.join(', ') || '');
  const [clientLogo, setClientLogo] = useState(campaign?.clientLogo || LOGOS.NIKE);

  useEffect(() => {
    if (campaign) {
      setName(campaign.name);
      setClient(campaign.client);
      setCategory(campaign.category);
      setHashtags(campaign.trackingParams?.hashtags.join(', ') || '');
      setMentions(campaign.trackingParams?.mentions.join(', ') || '');
      setKeywords(campaign.trackingParams?.keywords.join(', ') || '');
      setClientLogo(campaign.clientLogo);
    } else {
      setName(''); setClient(''); setCategory('Lifestyle'); setHashtags(''); setMentions(''); setKeywords(''); setClientLogo(LOGOS.NIKE);
    }
  }, [campaign, isOpen]);

  const handleClientSelect = (brandName: string) => {
    setClient(brandName);
    const selectedBrand = BRANDS.find(b => b.name === brandName);
    if (selectedBrand) setClientLogo(selectedBrand.logo);
  };

  const handleQuickAddMention = (brandName: string) => {
    const handle = `@${brandName.toLowerCase().replace(/\s+/g, '')}`;
    const currentMentions = mentions.split(',').map(m => m.trim()).filter(Boolean);
    if (!currentMentions.includes(handle)) {
      setMentions([...currentMentions, handle].join(', '));
    }
  };

  if (!isOpen) return null;

  const handleSave = () => {
    const updatedCampaign: Campaign = {
      id: campaign?.id || `c-${Date.now()}`,
      name,
      client,
      clientLogo,
      category,
      status: campaign?.status || 'active',
      influencerCount: campaign?.influencerCount || 0,
      totalReach: campaign?.totalReach || '0',
      totalEngagement: campaign?.totalEngagement || '0%',
      totalValue: campaign?.totalValue || '$0',
      thumbnails: campaign?.thumbnails || [],
      trackingParams: {
        hashtags: hashtags.split(',').map(s => s.trim()).filter(Boolean),
        mentions: mentions.split(',').map(s => s.trim()).filter(Boolean),
        keywords: keywords.split(',').map(s => s.trim()).filter(Boolean),
        targetBrands: [client]
      }
    };
    onSave(updatedCampaign);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.45)]" onClick={onClose}></div>
      <div className="bg-white rounded-lg w-full max-w-2xl overflow-hidden shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] relative animate-in zoom-in duration-200 flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#f0f0f0]">
          <div>
            <h3 className="text-[18px] font-semibold text-[rgba(0,0,0,0.88)]">{campaign ? 'Edit Campaign' : 'New Campaign'}</h3>
            <p className="text-[rgba(0,0,0,0.45)] text-[13px]">Define tracking parameters and intelligence triggers.</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-[#f5f5f5] rounded-lg text-[rgba(0,0,0,0.45)] transition-colors">
            <IconX size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* General */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-[#1677ff] rounded-full"></div>
              <h4 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">General Information</h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-[12px] text-[rgba(0,0,0,0.65)] block mb-1">Campaign Title</label>
                <input
                  value={name} onChange={e => setName(e.target.value)}
                  type="text" placeholder="e.g. Summer Collection 2025"
                  className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] focus:border-[#1677ff] focus:shadow-[0_0_0_2px_rgba(22,119,255,0.1)] outline-none transition-all text-[14px]"
                />
              </div>
              <div>
                <label className="text-[12px] text-[rgba(0,0,0,0.65)] block mb-1">Select Client</label>
                <div className="relative">
                  <select
                    value={client} onChange={e => handleClientSelect(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] focus:border-[#1677ff] outline-none transition-all bg-white text-[14px] appearance-none cursor-pointer"
                  >
                    <option value="">Choose Brand...</option>
                    {BRANDS.map(brand => (
                      <option key={brand.id} value={brand.name}>{brand.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[rgba(0,0,0,0.25)]">
                    <IconChevronDown size={16} />
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-[12px] text-[rgba(0,0,0,0.65)] block mb-1">Brand Identity</label>
                <div className="flex items-center gap-2.5 p-2 bg-[#fafafa] rounded-lg border border-[#f0f0f0] h-[40px]">
                  <div className="w-7 h-7 rounded bg-white p-0.5 border border-[#f0f0f0] flex items-center justify-center shrink-0">
                    <UI_LogoImage src={clientLogo} name={client || 'Brand'} textClassName="text-[9px]" />
                  </div>
                  <div className="text-[12px] text-[rgba(0,0,0,0.45)] truncate">{client || 'No brand selected'}</div>
                </div>
              </div>
              <div>
                <label className="text-[12px] text-[rgba(0,0,0,0.65)] block mb-1">Category</label>
                <select
                  value={category} onChange={e => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] focus:border-[#1677ff] outline-none transition-all bg-white text-[14px]"
                >
                  <option>Sports</option>
                  <option>Fashion</option>
                  <option>Lifestyle</option>
                  <option>Technology</option>
                  <option>Beverage</option>
                  <option>Travel</option>
                </select>
              </div>
            </div>
          </section>

          {/* Tracking Intelligence */}
          <section className="bg-[#fafafa] p-5 rounded-lg border border-[#f0f0f0]">
            <div className="flex items-center gap-2 mb-5">
              <IconTarget className="text-[#1677ff]" size={16} />
              <h4 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">Tracking Intelligence</h4>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <IconHash size={13} className="text-[rgba(0,0,0,0.45)]" />
                  <label className="text-[12px] text-[rgba(0,0,0,0.65)]">Hashtags</label>
                </div>
                <input
                  value={hashtags} onChange={e => setHashtags(e.target.value)}
                  type="text" placeholder="#SummerVibes, #NewLaunch"
                  className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] focus:border-[#1677ff] outline-none transition-all bg-white text-[13px]"
                />
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <IconAt size={13} className="text-[rgba(0,0,0,0.45)]" />
                  <label className="text-[12px] text-[rgba(0,0,0,0.65)]">Mentions / Brand Pages</label>
                </div>
                <input
                  value={mentions} onChange={e => setMentions(e.target.value)}
                  type="text" placeholder="@Nike, @NikeDXB"
                  className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] focus:border-[#1677ff] outline-none transition-all bg-white text-[13px]"
                />
                <div className="mt-2">
                  <span className="text-[11px] text-[rgba(0,0,0,0.45)] block mb-1.5">Quick-Add Monitored Brands:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {BRANDS.map(brand => (
                      <button
                        key={brand.id}
                        onClick={() => handleQuickAddMention(brand.name)}
                        className="flex items-center gap-1 px-2 py-1 bg-white border border-[#d9d9d9] rounded-lg hover:border-[#1677ff] hover:text-[#1677ff] transition-all text-[11px] text-[rgba(0,0,0,0.65)]"
                      >
                        <UI_LogoImage src={brand.logo} name={brand.name} className="w-3 h-3" textClassName="text-[6px]" />
                        {brand.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <IconSearch size={13} className="text-[rgba(0,0,0,0.45)]" />
                  <label className="text-[12px] text-[rgba(0,0,0,0.65)]">Keywords / Context</label>
                </div>
                <input
                  value={keywords} onChange={e => setKeywords(e.target.value)}
                  type="text" placeholder="Running, Marathons, Fitness Goals"
                  className="w-full px-3 py-2 rounded-lg border border-[#d9d9d9] focus:border-[#1677ff] outline-none transition-all bg-white text-[13px]"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="px-6 py-4 border-t border-[#f0f0f0] bg-white flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1.5 text-[rgba(0,0,0,0.88)] font-normal text-[14px] border border-[#d9d9d9] rounded-lg hover:border-[rgba(0,0,0,0.88)] transition-colors">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!name || !client}
            className="px-4 py-1.5 bg-[#1677ff] text-white rounded-lg font-normal text-[14px] hover:bg-[#4096ff] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-[0_2px_0_rgba(5,145,255,0.1)]"
          >
            <IconCheck size={16} />
            {campaign ? 'Update' : 'Create Campaign'}
          </button>
        </div>
      </div>
    </div>
  );
};

const CampaignCard: React.FC<{
  campaign: Campaign;
  viewMode: 'grid' | 'list';
  onClick?: (c: Campaign) => void;
  onEdit: (c: Campaign) => void;
  onDelete: (id: string) => void;
}> = ({ campaign, viewMode, onClick, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setShowMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (viewMode === 'grid') {
    return (
      <div
        onClick={() => onClick?.(campaign)}
        className="bg-white border border-[#f0f0f0] rounded-lg p-5 hover:shadow-[0_1px_2px_-2px_rgba(0,0,0,0.16),0_3px_6px_0_rgba(0,0,0,0.12),0_5px_12px_4px_rgba(0,0,0,0.09)] hover:border-[#d9d9d9] transition-all group cursor-pointer relative"
      >
        <div className="flex justify-between items-start mb-5">
          <div className="flex items-center gap-2.5">
            <UI_IconBox size="md" className="group-hover:opacity-80 transition-all border border-[#f0f0f0]">
              <UI_LogoImage src={campaign.clientLogo} name={campaign.client} />
            </UI_IconBox>
            <span className="text-[11px] font-medium text-[#1677ff] px-2 py-0.5 bg-[#e6f4ff] rounded-[4px] border border-[#91caff]">
              {campaign.category}
            </span>
          </div>
          <div className="relative" ref={menuRef}>
            <button onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }} className="p-1 rounded-lg text-[rgba(0,0,0,0.25)] hover:text-[rgba(0,0,0,0.65)] hover:bg-[#fafafa]">
              <IconDotsVertical size={18} />
            </button>
            {showMenu && <CampaignMenu onEdit={() => onEdit(campaign)} onDelete={() => onDelete(campaign.id)} onClose={() => setShowMenu(false)} />}
          </div>
        </div>
        <div className="mb-6">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h3 className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] group-hover:text-[#1677ff] truncate leading-tight">{campaign.name}</h3>
            {campaign.status === 'active' && <span className="w-2 h-2 rounded-full bg-[#52c41a] animate-pulse"></span>}
          </div>
          <p className="text-[12px] text-[rgba(0,0,0,0.45)] truncate">Client: {campaign.client}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {campaign.trackingParams?.hashtags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] text-[rgba(0,0,0,0.45)] bg-[#fafafa] px-1.5 py-0.5 rounded border border-[#f0f0f0]">{tag}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#f5f5f5] pt-4">
          <UI_Stat label="Talent" value={campaign.influencerCount} />
          <UI_Stat label="Reach" value={campaign.totalReach} />
          <UI_Stat label="Value" value={campaign.totalValue} color="text-[#1677ff]" align="end" />
        </div>
      </div>
    );
  }

  return (
    <UI_Card onClick={() => onClick?.(campaign)} className="relative overflow-visible">
      <UI_IconBox size="md" className="group-hover:opacity-80 transition-all shrink-0 border border-[#f0f0f0]">
        <UI_LogoImage src={campaign.clientLogo} name={campaign.client} />
      </UI_IconBox>
      <div className="flex flex-col gap-0.5 w-40 shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="text-[rgba(0,0,0,0.88)] text-[14px] font-semibold leading-tight group-hover:text-[#1677ff] truncate">{campaign.name}</div>
        </div>
        <span className="text-[11px] font-medium text-[#1677ff] px-1.5 py-0 bg-[#e6f4ff] rounded-[4px] border border-[#91caff] w-fit">{campaign.category}</span>
      </div>
      <div className="flex justify-start items-center gap-3 flex-1 ml-3 border-l border-[#f5f5f5] pl-5">
        <UI_AvatarStack items={campaign.thumbnails} count={campaign.influencerCount} />
      </div>
      <div className="flex justify-end items-center gap-6 shrink-0 pr-1 border-l border-[#f0f0f0] pl-6">
        <UI_Stat label="Talent" value={campaign.influencerCount} align="center" />
        <UI_Stat label="Reach" value={campaign.totalReach} align="center" />
        <UI_Stat label="Value" value={campaign.totalValue} color="text-[#1677ff]" align="end" />
      </div>
      <div className="relative shrink-0 ml-3 border-l border-[#f0f0f0] pl-3" ref={menuRef}>
        <button onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }} className="p-1 rounded-lg text-[rgba(0,0,0,0.25)] hover:text-[rgba(0,0,0,0.65)]">
          <IconDotsVertical size={18} />
        </button>
        {showMenu && <CampaignMenu onEdit={() => onEdit(campaign)} onDelete={() => onDelete(campaign.id)} onClose={() => setShowMenu(false)} />}
      </div>
    </UI_Card>
  );
};

const DashboardCampaign: React.FC<DashboardCampaignProps> = ({
  campaigns,
  onCampaignClick,
  onUpdateCampaign,
  onCreateCampaign,
  onDeleteCampaign
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | undefined>();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleCreateNew = () => {
    setEditingCampaign(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (c: Campaign) => {
    setEditingCampaign(c);
    setIsModalOpen(true);
  };

  const handleSave = (c: Campaign) => {
    if (editingCampaign) {
      onUpdateCampaign?.(c);
    } else {
      onCreateCampaign?.(c);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <CreateEditCampaignModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        campaign={editingCampaign}
      />

      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.88)] leading-tight">Campaign Folders</h1>
          <p className="text-[rgba(0,0,0,0.45)] text-[14px]">Manage monitoring parameters and tracking intelligence.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-[#f5f5f5] p-0.5 rounded-lg border border-[#f0f0f0]">
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white text-[#1677ff] shadow-sm' : 'text-[rgba(0,0,0,0.25)]'}`}><IconLayoutGrid size={18} /></button>
            <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white text-[#1677ff] shadow-sm' : 'text-[rgba(0,0,0,0.25)]'}`}><IconList size={18} /></button>
          </div>
          <button onClick={handleCreateNew} className="flex items-center gap-1.5 px-4 py-1.5 bg-[#1677ff] text-white rounded-lg font-normal text-[14px] hover:bg-[#4096ff] transition-all shadow-[0_2px_0_rgba(5,145,255,0.1)]"><IconPlus size={16} />New Campaign</button>
        </div>
      </div>

      <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12" : "flex flex-col gap-1 pb-12"}>
        {campaigns.length > 0 ? (
          campaigns.map(campaign => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              viewMode={viewMode}
              onClick={onCampaignClick}
              onEdit={handleEdit}
              onDelete={onDeleteCampaign || (() => {})}
            />
          ))
        ) : (
          <div className="col-span-full py-16 bg-white border border-dashed border-[#d9d9d9] rounded-lg flex flex-col items-center justify-center text-[rgba(0,0,0,0.25)]">
            <IconFolder size={40} className="mb-3 opacity-30" />
            <p className="font-normal text-[14px]">No Campaigns Active</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCampaign;
