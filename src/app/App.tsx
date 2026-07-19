import React, { useState, useMemo, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import InfluencerList from './components/InfluencerList';
import InfluencerDetail from './components/InfluencerDetail';
import DashboardCampaign from './components/DashboardCampaign';
import CampaignDetail from './components/CampaignDetail';
import BrandList from './components/BrandList';
import BrandDetail from './components/BrandDetail';
import MediaLibrary from './components/MediaLibrary';
import ReportsModule from './components/ReportsModule';
import ComparatorModule from './components/ComparatorModule';
import { INFLUENCERS, CAMPAIGNS, BRANDS } from './components/constants';
import { SearchEntity, Influencer, Campaign, Brand, AppView } from './components/types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('influencers');
  const [activeFilters, setActiveFilters] = useState<SearchEntity[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [campaignList, setCampaignList] = useState<Campaign[]>(CAMPAIGNS);

  const filteredInfluencers = useMemo(() => {
    if (activeFilters.length === 0) return INFLUENCERS;
    return INFLUENCERS.filter(inf => {
      const textFilters = activeFilters.filter(f => f.type === 'text');
      const categoryFilters = activeFilters.filter(f => f.type === 'category');
      if (textFilters.length > 0 && !textFilters.some(f => inf.name.toLowerCase().includes(f.label.toLowerCase()))) return false;
      if (categoryFilters.length > 0 && !categoryFilters.some(f => inf.categories.includes(f.label))) return false;
      return true;
    });
  }, [activeFilters]);

  const filteredCampaigns = useMemo(() => {
    if (activeFilters.length === 0) return campaignList;
    return campaignList.filter(camp => {
      const textFilters = activeFilters.filter(f => f.type === 'text');
      if (textFilters.length > 0 && !textFilters.some(f => camp.name.toLowerCase().includes(f.label.toLowerCase()) || camp.client.toLowerCase().includes(f.label.toLowerCase()))) return false;
      return true;
    });
  }, [activeFilters, campaignList]);

  const filteredBrands = useMemo(() => {
    if (activeFilters.length === 0) return BRANDS;
    return BRANDS.filter(brand => {
      const textFilters = activeFilters.filter(f => f.type === 'text');
      if (textFilters.length > 0 && !textFilters.some(f => brand.name.toLowerCase().includes(f.label.toLowerCase()))) return false;
      return true;
    });
  }, [activeFilters]);

  const handleLaunchSearch = useCallback(() => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      const contentStart = document.getElementById('results-area');
      if (contentStart) contentStart.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 800);
  }, []);

  const handleViewChange = (view: AppView) => {
    setActiveView(view);
    setSelectedInfluencer(null);
    setSelectedCampaign(null);
    setSelectedBrand(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateCampaign = (campaign: Campaign) => {
    setCampaignList(prev => [...prev, campaign]);
  };

  const handleUpdateCampaign = (campaign: Campaign) => {
    setCampaignList(prev => prev.map(c => c.id === campaign.id ? campaign : c));
  };

  const handleDeleteCampaign = (id: string) => {
    setCampaignList(prev => prev.filter(c => c.id !== id));
  };

  const renderContent = () => {
    if (activeView === 'dashboard') {
      if (selectedCampaign) {
        return <CampaignDetail campaign={selectedCampaign} onBack={() => setSelectedCampaign(null)} onInfluencerClick={(inf) => { setSelectedInfluencer(inf); setActiveView('influencers'); }} />;
      }
      return (
        <DashboardCampaign
          campaigns={filteredCampaigns}
          onCampaignClick={setSelectedCampaign}
          onCreateCampaign={handleCreateCampaign}
          onUpdateCampaign={handleUpdateCampaign}
          onDeleteCampaign={handleDeleteCampaign}
        />
      );
    }

    if (activeView === 'brands') {
      if (selectedBrand) {
        return <BrandDetail brand={selectedBrand} onBack={() => setSelectedBrand(null)} />;
      }
      return <BrandList brands={filteredBrands} totalCount={BRANDS.length} onBrandClick={setSelectedBrand} />;
    }

    if (activeView === 'media') {
      return <MediaLibrary />;
    }

    if (activeView === 'reports') {
      return <ReportsModule />;
    }

    if (activeView === 'comparator') {
      return <ComparatorModule />;
    }

    if (selectedInfluencer) {
      return <InfluencerDetail influencer={selectedInfluencer} onBack={() => setSelectedInfluencer(null)} />;
    }

    return (
      <div className="w-full">
        <div className="mb-8">
          <CategoryBar />
        </div>
        <div id="results-area" className="w-full pt-2">
          <InfluencerList
            influencers={filteredInfluencers}
            totalCount={INFLUENCERS.length}
            isSearching={isSearching}
            onInfluencerClick={setSelectedInfluencer}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar activeView={activeView} onViewChange={handleViewChange} />
      <main className="flex-1 ml-60 min-w-0 pb-16 transition-all duration-300 relative px-6">
        <Header onFilterChange={setActiveFilters} onLaunchSearch={handleLaunchSearch} />

        <div className="w-full animate-in fade-in duration-500">
          <div className="max-w-7xl mx-auto pt-2">
            {renderContent()}
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-60 right-0 h-8 bg-white/90 backdrop-blur-sm border-t border-[#f0f0f0] flex items-center justify-center z-40">
        <p className="text-[11px] font-normal text-[rgba(0,0,0,0.25)] tracking-wide">
          2024 &copy; Monitoring Influencer &mdash; v2.5.0 Plus
        </p>
      </footer>
    </div>
  );
};

export default App;
