import React from 'react';
import { Brand } from './types';
import BrandCard from './BrandCard';
import { IconMoodEmpty } from '@tabler/icons-react';

interface BrandListProps {
  brands: Brand[];
  totalCount: number;
  isSearching?: boolean;
  onBrandClick?: (brand: Brand) => void;
}

const BrandList: React.FC<BrandListProps> = ({
  brands,
  totalCount,
  isSearching = false,
  onBrandClick
}) => {
  return (
    <div className="pb-12">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-8 border-b border-[#f0f0f0] w-full relative">
          <div className="flex items-center gap-2 pb-2.5 border-b-2 border-[#1677ff] -mb-[1px] relative z-10">
            <span className="text-[14px] font-medium text-[rgba(0,0,0,0.88)] leading-[22px]">Monitored Brands</span>
            <div className="bg-[#1677ff] text-white text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] leading-[16px]">
              {brands.length}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 min-h-[400px]">
        {brands.length > 0 ? (
          brands.map(brand => (
            <div key={brand.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <BrandCard
                brand={brand}
                onClick={onBrandClick}
              />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg border border-dashed border-[#d9d9d9]">
            <div className="w-14 h-14 bg-[#fafafa] rounded-full flex items-center justify-center mb-3 text-[rgba(0,0,0,0.25)]">
              <IconMoodEmpty size={36} />
            </div>
            <h3 className="text-[rgba(0,0,0,0.88)] font-medium text-[16px]">No brands found</h3>
            <p className="text-[rgba(0,0,0,0.45)] text-[14px] mt-1">Try a different search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandList;
