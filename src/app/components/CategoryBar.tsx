import React from 'react';
import { CATEGORIES } from './constants';

const CategoryBar: React.FC = () => {
  return (
    <div className="py-2 px-0">
      <div className="mb-5 flex flex-col gap-1">
        <h2 className="text-[rgba(0,0,0,0.88)] font-semibold text-[20px] leading-[28px]">Explore Categories</h2>
        <p className="text-[rgba(0,0,0,0.45)] text-[14px]">Select a niche to filter your results</p>
      </div>

      <div className="flex items-center gap-6 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="flex flex-col items-center gap-2.5 min-w-[64px] cursor-pointer group">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-[#e6f4ff] transition-all group-hover:bg-[#bae0ff] group-hover:scale-105`}>
              <div className="text-[#1677ff]">
                {cat.icon}
              </div>
            </div>
            <span className="text-[12px] font-normal text-[rgba(0,0,0,0.45)] group-hover:text-[rgba(0,0,0,0.88)] text-center transition-colors">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
