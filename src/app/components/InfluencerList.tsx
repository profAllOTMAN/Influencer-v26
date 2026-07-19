import React from 'react';
import { Influencer } from './types';
import InfluencerCard from './InfluencerCard';
import {
  IconFilter,
  IconChevronLeft,
  IconChevronRight,
  IconMoodEmpty,
  IconLoader2
} from '@tabler/icons-react';

interface InfluencerListProps {
  influencers: Influencer[];
  totalCount: number;
  isSearching?: boolean;
  onInfluencerClick?: (influencer: Influencer) => void;
}

const InfluencerList: React.FC<InfluencerListProps> = ({
  influencers,
  totalCount,
  isSearching = false,
  onInfluencerClick
}) => {
  return (
    <div className="pb-12">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-8 border-b border-[#f0f0f0] w-full relative">
          <div className="flex items-center gap-2 pb-2.5 border-b-2 border-[#1677ff] -mb-[1px] relative z-10">
            <span className="text-[14px] font-medium text-[rgba(0,0,0,0.88)] leading-[22px]">Influencers</span>
            <div className={`bg-[#1677ff] text-white text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] leading-[16px] transition-all duration-300 ${isSearching ? 'scale-110' : ''}`}>
              {isSearching ? <IconLoader2 size={12} className="animate-spin" /> : influencers.length}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-6">
          <button className="flex items-center gap-1.5 bg-white text-[rgba(0,0,0,0.88)] text-[13px] font-normal px-3 py-1.5 rounded-lg border border-[#d9d9d9] hover:border-[#4096ff] hover:text-[#4096ff] transition-all">
            <IconFilter size={14} className="text-[rgba(0,0,0,0.45)]" />
            Sort by Reach
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1 min-h-[400px] relative">
        <div className={`flex flex-col gap-1 transition-all duration-500 ${isSearching ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'}`}>
          {influencers.length > 0 ? (
            influencers.map(influencer => (
              <div key={influencer.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <InfluencerCard
                  influencer={influencer}
                  onClick={onInfluencerClick}
                />
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg border border-dashed border-[#d9d9d9] animate-in zoom-in duration-300">
              <div className="w-14 h-14 bg-[#fafafa] rounded-full flex items-center justify-center mb-3 text-[rgba(0,0,0,0.25)]">
                <IconMoodEmpty size={36} />
              </div>
              <h3 className="text-[rgba(0,0,0,0.88)] font-medium text-[16px]">No matches found</h3>
              <p className="text-[rgba(0,0,0,0.45)] text-[14px] mt-1">Try adjusting your filters or search keywords.</p>
            </div>
          )}
        </div>
      </div>

      {!isSearching && influencers.length > 0 && (
        <div className="flex items-center justify-between mt-8 border-t border-[#f0f0f0] pt-4 animate-in fade-in duration-1000">
          <p className="text-[12px] text-[rgba(0,0,0,0.45)] font-normal">
            Showing {influencers.length} of {totalCount} influencers
          </p>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center border border-[#d9d9d9] rounded-lg text-[rgba(0,0,0,0.25)] hover:border-[#4096ff] hover:text-[#4096ff] transition-colors">
              <IconChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1 mx-1">
              <span className="w-8 h-8 flex items-center justify-center text-white font-medium bg-[#1677ff] rounded-lg text-[13px]">1</span>
            </div>
            <button className="w-8 h-8 flex items-center justify-center border border-[#d9d9d9] rounded-lg text-[rgba(0,0,0,0.65)] hover:border-[#4096ff] hover:text-[#4096ff] transition-colors">
              <IconChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfluencerList;
