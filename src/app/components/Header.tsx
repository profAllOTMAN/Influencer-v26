import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  IconSearch,
  IconX,
  IconUser,
  IconChevronRight,
  IconTag,
  IconArrowRight
} from '@tabler/icons-react';
import { INFLUENCERS, CATEGORIES } from './constants';
import { SearchEntity, PlatformType } from './types';
import { PLATFORM_META, UI_SocialIcon } from './DesignSystem';

interface HeaderProps {
  onFilterChange: (entities: SearchEntity[]) => void;
  onLaunchSearch?: () => void;
}

const PLATFORMS: { label: string; value: PlatformType; icon: React.ReactNode }[] = [
  { label: PLATFORM_META.instagram.label, value: 'instagram', icon: <UI_SocialIcon platform="instagram" className="w-5 h-5 border-0 shadow-none" /> },
  { label: PLATFORM_META.tiktok.label, value: 'tiktok', icon: <UI_SocialIcon platform="tiktok" className="w-5 h-5 border-0 shadow-none" /> },
  { label: PLATFORM_META.youtube.label, value: 'youtube', icon: <UI_SocialIcon platform="youtube" className="w-5 h-5 border-0 shadow-none" /> },
  { label: PLATFORM_META.facebook.label, value: 'facebook', icon: <UI_SocialIcon platform="facebook" className="w-5 h-5 border-0 shadow-none" /> },
  { label: PLATFORM_META.snapchat.label, value: 'snapchat', icon: <UI_SocialIcon platform="snapchat" className="w-5 h-5 border-0 shadow-none" /> },
  { label: PLATFORM_META.x.label, value: 'x', icon: <UI_SocialIcon platform="x" className="w-5 h-5 border-0 shadow-none" /> },
];

const Header: React.FC<HeaderProps> = ({ onFilterChange, onLaunchSearch }) => {
  const [inputValue, setInputValue] = useState('');
  const [entities, setEntities] = useState<SearchEntity[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onFilterChange(entities);
  }, [entities, onFilterChange]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredSuggestions = useMemo(() => {
    const platformFilters = entities.filter(e => e.type === 'platform').map(e => e.value);
    const categoryFilters = entities.filter(e => e.type === 'category').map(e => e.label);

    const influencers = INFLUENCERS.filter(inf => {
      const matchesText = inf.name.toLowerCase().includes(inputValue.toLowerCase());
      const matchesPlatforms = platformFilters.length === 0 || platformFilters.every(p => inf.socials.some(s => s.platform === p));
      const matchesCategories = categoryFilters.length === 0 || categoryFilters.every(c => inf.categories.includes(c));
      const notAlreadySelected = !entities.some(e => e.id === inf.id);
      return matchesText && matchesPlatforms && matchesCategories && notAlreadySelected;
    }).slice(0, 3);

    const categories = CATEGORIES.filter(cat => {
      const matchesText = cat.name.toLowerCase().includes(inputValue.toLowerCase());
      const notAlreadySelected = !entities.some(e => e.id === cat.id);
      return matchesText && notAlreadySelected;
    }).slice(0, 4);

    const platforms = PLATFORMS.filter(p => {
      const matchesText = p.label.toLowerCase().includes(inputValue.toLowerCase());
      const notAlreadySelected = !entities.some(e => e.value === p.value);
      return matchesText && notAlreadySelected;
    }).slice(0, 3);

    return { influencers, categories, platforms };
  }, [inputValue, entities]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addEntity = (entity: SearchEntity) => {
    setEntities([...entities, entity]);
    setInputValue('');
    inputRef.current?.focus();
  };

  const removeEntity = (id: string) => {
    setEntities(entities.filter(e => e.id !== id));
  };

  const handleLaunchSearch = () => {
    if (onLaunchSearch) {
      setIsLaunching(true);
      onLaunchSearch();
      setShowSuggestions(false);
      setTimeout(() => setIsLaunching(false), 800);
    }
  };

  return (
    <div className={`w-full py-5 px-6 flex flex-col items-center sticky top-0 z-[50] transition-all duration-300 ${isScrolled || showSuggestions ? 'bg-white/95 backdrop-blur-md border-b border-[#f0f0f0] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]' : 'bg-transparent'}`}>
      <div ref={containerRef} className="relative w-full max-w-3xl mx-auto pointer-events-auto">
        <div
          className={`flex items-center gap-2 px-4 py-2 bg-white border transition-all duration-300 rounded-lg ${
            showSuggestions ? 'border-[#1677ff] shadow-[0_0_0_2px_rgba(22,119,255,0.1)]' : 'border-[#d9d9d9] hover:border-[#4096ff]'
          } ${isLaunching ? 'scale-[0.99]' : ''}`}
          onClick={() => inputRef.current?.focus()}
        >
          <div className={`p-1.5 rounded transition-colors ${showSuggestions ? 'text-[#1677ff]' : 'text-[rgba(0,0,0,0.25)]'}`}>
            <IconSearch size={18} />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
            {entities.map(entity => (
              <div
                key={entity.id}
                className="flex items-center gap-1 pl-2 pr-1 py-1 bg-[#e6f4ff] border border-[#91caff] rounded animate-in fade-in zoom-in duration-200"
              >
                <span className="text-[#1677ff] shrink-0">{entity.icon}</span>
                <span className="text-[12px] font-medium text-[#1677ff] whitespace-nowrap">{entity.label}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeEntity(entity.id); }}
                  className="p-0.5 hover:bg-[#bae0ff] rounded text-[#1677ff] transition-colors"
                >
                  <IconX size={12} />
                </button>
              </div>
            ))}

            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => e.key === 'Enter' && handleLaunchSearch()}
              placeholder={entities.length === 0 ? "Search platform, category, or talent..." : "Add filter..."}
              className="flex-1 min-w-[160px] bg-transparent border-none outline-none text-[14px] font-normal text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.25)] py-1"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-2">
            {entities.length > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); setEntities([]); }}
                className="text-[12px] font-normal text-[rgba(0,0,0,0.45)] hover:text-[#ff4d4f] transition-colors px-2 py-1 rounded hover:bg-[#fff2f0]"
              >
                Reset
              </button>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); handleLaunchSearch(); }}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-medium text-[14px] transition-all ${
                entities.length > 0 || inputValue.trim()
                  ? 'bg-[#1677ff] text-white hover:bg-[#4096ff] shadow-[0_2px_0_rgba(5,145,255,0.1)]'
                  : 'bg-[#f5f5f5] text-[rgba(0,0,0,0.25)] cursor-not-allowed'
              }`}
              disabled={entities.length === 0 && !inputValue.trim()}
            >
              Search
              <IconArrowRight size={16} className={isLaunching ? 'animate-ping' : ''} />
            </button>
          </div>
        </div>

        {showSuggestions && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#d9d9d9] rounded-lg shadow-[0_6px_16px_0_rgba(0,0,0,0.08),0_3px_6px_-4px_rgba(0,0,0,0.12),0_9px_28px_8px_rgba(0,0,0,0.05)] overflow-hidden animate-in slide-in-from-top-2 fade-in duration-300">
            <div className="p-5 max-h-[60vh] overflow-y-auto">

              {filteredSuggestions.platforms.length > 0 && (
                <div className="mb-5">
                  <div className="text-[12px] font-medium text-[rgba(0,0,0,0.45)] mb-3 pb-2 border-b border-[#f0f0f0]">
                    Platforms
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {filteredSuggestions.platforms.map(p => (
                      <button
                        key={p.value}
                        onClick={() => addEntity({ id: `plat-${p.value}`, type: 'platform', label: p.label, value: p.value, icon: p.icon })}
                        className="flex items-center gap-2.5 p-3 bg-[#fafafa] hover:bg-[#e6f4ff] hover:border-[#91caff] rounded-lg group transition-all border border-transparent"
                      >
                        <div className="w-8 h-8 rounded-lg bg-white border border-[#f0f0f0] flex items-center justify-center text-[rgba(0,0,0,0.45)] group-hover:text-[#1677ff] group-hover:border-[#91caff] transition-all">
                          {p.icon}
                        </div>
                        <span className="text-[13px] font-medium text-[rgba(0,0,0,0.88)] group-hover:text-[#1677ff]">{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredSuggestions.categories.length > 0 && (
                <div className="mb-5">
                  <div className="text-[12px] font-medium text-[rgba(0,0,0,0.45)] mb-3 pb-2 border-b border-[#f0f0f0]">
                    Categories
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {filteredSuggestions.categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => addEntity({ id: cat.id, type: 'category', label: cat.name, icon: <IconTag size={12} /> })}
                        className="flex items-center gap-3 px-4 py-3 bg-[#fafafa] hover:bg-[#e6f4ff] hover:border-[#91caff] rounded-lg group transition-all text-left border border-transparent"
                      >
                        <div className="p-2 rounded-lg bg-[#e6f4ff] border border-[#91caff] text-[#1677ff] group-hover:scale-105 transition-transform">
                          {React.cloneElement(cat.icon as React.ReactElement<any>, { size: 16 })}
                        </div>
                        <span className="text-[13px] font-medium text-[rgba(0,0,0,0.88)]">{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredSuggestions.influencers.length > 0 && (
                <div>
                  <div className="text-[12px] font-medium text-[rgba(0,0,0,0.45)] mb-3 pb-2 border-b border-[#f0f0f0]">
                    Talent
                  </div>
                  <div className="space-y-1">
                    {filteredSuggestions.influencers.map(inf => (
                      <button
                        key={inf.id}
                        onClick={() => addEntity({ id: inf.id, type: 'influencer', label: inf.name, icon: <IconUser size={12} /> })}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#e6f4ff] rounded-lg group transition-all text-left"
                      >
                        <div className="flex items-center gap-3">
                          <img src={inf.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-[#f0f0f0]" />
                          <div className="flex flex-col">
                            <span className="text-[13px] font-medium text-[rgba(0,0,0,0.88)] group-hover:text-[#1677ff]">{inf.name}</span>
                            <span className="text-[11px] text-[rgba(0,0,0,0.45)]">{inf.categories.join(' \u2022 ')}</span>
                          </div>
                        </div>
                        <IconChevronRight size={16} className="text-[rgba(0,0,0,0.25)] group-hover:text-[#1677ff] group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
