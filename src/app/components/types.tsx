import React from 'react';

export type AppView = 'influencers' | 'dashboard' | 'brands' | 'media' | 'reports' | 'comparator';
export type PlatformType = 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'snapchat' | 'x';
export type MediaType = 'post' | 'story' | 'reel' | 'short' | 'video' | 'carousel';

export interface SocialMetric {
  platform: PlatformType;
  count: string;
  posts: number;
}

export interface Influencer {
  id: string;
  name: string;
  avatar: string;
  isVerified: boolean;
  isFeatured: boolean;
  socials: SocialMetric[];
  categories: string[];
  locations: string[];
  engagement: string;
  avgReach: string;
  mediaValue: string;
  partnerBrands?: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  socials: SocialMetric[];
  influencers: string[];
  engagement: string;
  avgReach: string;
  mediaValue: string;
}

export interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

export interface SearchEntity {
  id: string;
  type: 'influencer' | 'category' | 'platform' | 'text' | 'campaign' | 'brand';
  label: string;
  value?: string;
  icon?: React.ReactNode;
}

export interface CampaignMedia {
  id: string;
  type: 'video' | 'image' | 'carousel';
  thumbnail: string;
  reach: string;
  engagement: string;
  value: string;
}

export interface MediaItem {
  id: string;
  platform: PlatformType;
  type: MediaType;
  influencerId: string;
  brandId: string;
  campaignId: string;
  thumbnail: string;
  caption: string;
  publishedAt: string;
  engagement: number;
  reach: number;
  impressions: number;
  value: number;
  status: 'active' | 'archived';
}

export interface Campaign {
  id: string;
  name: string;
  client: string;
  clientLogo: string;
  category: string;
  status: 'active' | 'completed';
  influencerCount: number;
  totalReach: string;
  totalEngagement: string;
  totalValue: string;
  thumbnails: string[];
  trackingParams?: {
    hashtags: string[];
    mentions: string[];
    keywords: string[];
    targetBrands: string[];
  };
}
