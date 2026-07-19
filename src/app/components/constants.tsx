import React from 'react';
import { 
  IconPlaneDeparture, 
  IconBarbell, 
  IconShirt, 
  IconSparkles, 
  IconHammer, 
  IconToolsKitchen2, 
  IconHeart, 
  IconUsers, 
  IconDeviceGamepad2, 
  IconCpu 
} from '@tabler/icons-react';
import { Category, Influencer, Campaign, Brand, MediaItem } from './types';

export const LOGOS = {
  EMIRATES: 'https://cdn.simpleicons.org/emirates/D71921',
  BMW: 'https://cdn.simpleicons.org/bmw/0066B1',
  PEPSI: 'https://cdn.simpleicons.org/pepsi/005CB4',
  NIKE: 'https://cdn.simpleicons.org/nike/111111',
  ADIDAS: 'https://cdn.simpleicons.org/adidas/111111',
  APPLE: 'https://cdn.simpleicons.org/apple/111111',
  COCA_COLA: 'https://cdn.simpleicons.org/cocacola/F40009'
};

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Travel', icon: <IconPlaneDeparture size={22} stroke={1.5} />, color: 'bg-teal-400' },
  { id: '2', name: 'Fitness', icon: <IconBarbell size={22} stroke={1.5} />, color: 'bg-indigo-400' },
  { id: '3', name: 'Fashion', icon: <IconShirt size={22} stroke={1.5} />, color: 'bg-zinc-400' },
  { id: '4', name: 'Beauty', icon: <IconSparkles size={22} stroke={1.5} />, color: 'bg-rose-400' },
  { id: '5', name: 'DIY and Crafts', icon: <IconHammer size={22} stroke={1.5} />, color: 'bg-pink-400' },
  { id: '6', name: 'Food', icon: <IconToolsKitchen2 size={22} stroke={1.5} />, color: 'bg-red-400' },
  { id: '7', name: 'Lifestyle', icon: <IconHeart size={22} stroke={1.5} />, color: 'bg-amber-400' },
  { id: '8', name: 'Family', icon: <IconUsers size={22} stroke={1.5} />, color: 'bg-orange-400' },
  { id: '9', name: 'Gaming', icon: <IconDeviceGamepad2 size={22} stroke={1.5} />, color: 'bg-blue-400' },
  { id: '10', name: 'Technology', icon: <IconCpu size={22} stroke={1.5} />, color: 'bg-sky-400' },
];

export const INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: 'Karen Wazen',
    avatar: 'https://img.businessoffashion.com/resizer/v2/https%3A%2F%2Fprod-bof-media.s3.eu-west-1.amazonaws.com%2F13%2F746ac84a1245748beb2b8cad4aa0f4%2FIMG_5201.JPG?auth=ab0089bce90547789c170e718d64185d5cd4fd82400ff1edf764075738144601&height=350',
    isVerified: true,
    isFeatured: false,
    socials: [
      { platform: 'instagram', count: '8.1M', posts: 120 },
      { platform: 'facebook', count: '4M', posts: 120 },
      { platform: 'tiktok', count: '4M', posts: 120 },
      { platform: 'snapchat', count: '203K', posts: 120 }
    ],
    categories: ['Fashion', 'Family'],
    locations: ['\u{1F1E6}\u{1F1EA}', '\u{1F1F1}\u{1F1E7}'],
    engagement: '3.4%',
    avgReach: '269.4K',
    mediaValue: '$ 2.7K',
    partnerBrands: [LOGOS.NIKE, LOGOS.EMIRATES, LOGOS.APPLE]
  },
  {
    id: '2',
    name: 'Ola Farahat',
    avatar: 'https://www.abouther.com/sites/default/files/2019/05/22/main_-_ola_farahat.jpg',
    isVerified: true,
    isFeatured: false,
    socials: [
      { platform: 'instagram', count: '1.3M', posts: 120 },
      { platform: 'facebook', count: '8.2K', posts: 120 },
      { platform: 'tiktok', count: '250K', posts: 120 },
      { platform: 'youtube', count: '10.9K', posts: 120 },
      { platform: 'x', count: '1.6M', posts: 120 }
    ],
    categories: ['Fashion', 'Beauty'],
    locations: ['\u{1F1E6}\u{1F1EA}', '\u{1F1F5}\u{1F1F8}'],
    engagement: '2.9%',
    avgReach: '145.2K',
    mediaValue: '$ 1.8K',
    partnerBrands: [LOGOS.ADIDAS, LOGOS.COCA_COLA, LOGOS.PEPSI]
  },
  {
    id: '3',
    name: 'Khaled Ameri',
    avatar: 'https://en.maaldif.com/wp-content/uploads/2025/03/Renowned-Emirati-Influencer-Khalid-Al-Ameri-Visits-Maldives-to-Promote-Local-Island-Tourism-in-Maldives.jpg',
    isVerified: true,
    isFeatured: false,
    socials: [
      { platform: 'instagram', count: '2.5M', posts: 120 },
      { platform: 'facebook', count: '8.2M', posts: 120 },
      { platform: 'tiktok', count: '5.2K', posts: 120 },
      { platform: 'youtube', count: '2.3M', posts: 120 }
    ],
    categories: ['Family', 'Lifestyle'],
    locations: ['\u{1F1E6}\u{1F1EA}'],
    engagement: '4.2%',
    avgReach: '310.5K',
    mediaValue: '$ 3.2K',
    partnerBrands: [LOGOS.PEPSI, LOGOS.EMIRATES, LOGOS.APPLE]
  },
  {
    id: '4',
    name: 'Lulwa Alkhataf',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMyLyaDUr8AF8EYueSxSKRoV9fUGElqMlEIA&s',
    isVerified: true,
    isFeatured: true,
    socials: [
      { platform: 'instagram', count: '841K', posts: 120 },
      { platform: 'facebook', count: '3.3K', posts: 120 },
      { platform: 'tiktok', count: '264K', posts: 120 },
      { platform: 'youtube', count: '255K', posts: 120 }
    ],
    categories: ['Travel', 'Fashion'],
    locations: ['\u{1F1F0}\u{1F1FC}'],
    engagement: '3.1%',
    avgReach: '92.4K',
    mediaValue: '$ 1.1K',
    partnerBrands: [LOGOS.EMIRATES, LOGOS.NIKE, LOGOS.APPLE]
  },
  {
    id: '5',
    name: 'Njoud Al Shammari',
    avatar: 'https://www.famousbirthdays.com/headshots/njoud-9.jpg',
    isVerified: true,
    isFeatured: true,
    socials: [
      { platform: 'instagram', count: '1.6M', posts: 120 },
      { platform: 'tiktok', count: '318K', posts: 120 },
      { platform: 'youtube', count: '1.8M', posts: 120 },
      { platform: 'x', count: '1.6M', posts: 120 },
      { platform: 'snapchat', count: '203K', posts: 120 }
    ],
    categories: ['Travel', 'Fashion', 'Beauty'],
    locations: ['\u{1F1F8}\u{1F1E6}'],
    engagement: '3.8%',
    avgReach: '210.8K',
    mediaValue: '$ 2.4K',
    partnerBrands: [LOGOS.ADIDAS, LOGOS.NIKE, LOGOS.PEPSI]
  }
];

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    name: 'Pepsi Summer 2024',
    client: 'PepsiCo',
    clientLogo: LOGOS.PEPSI,
    category: 'Beverage',
    status: 'active',
    influencerCount: 12,
    totalReach: '45.2M',
    totalEngagement: '4.8%',
    totalValue: '$124K',
    thumbnails: [INFLUENCERS[2].avatar, INFLUENCERS[4].avatar, 'https://picsum.photos/100/100?random=22'],
    trackingParams: {
      hashtags: ['#PepsiSummer', '#RefreshYourWorld'],
      mentions: ['@pepsi', '@pepsico'],
      keywords: ['Summer', 'Refresh', 'Beverage'],
      targetBrands: ['PepsiCo']
    }
  },
  {
    id: 'c2',
    name: 'BMW Urban Drive',
    client: 'BMW Group',
    clientLogo: LOGOS.BMW,
    category: 'Automotive',
    status: 'active',
    influencerCount: 10,
    totalReach: '28.4M',
    totalEngagement: '4.2%',
    totalValue: '$195K',
    thumbnails: [INFLUENCERS[0].avatar, INFLUENCERS[1].avatar, 'https://picsum.photos/100/100?random=62'],
    trackingParams: {
      hashtags: ['#BMWUrbanDrive', '#SheerDrivingPleasure'],
      mentions: ['@bmw', '@bmwgroup'],
      keywords: ['Urban', 'Drive', 'Luxury'],
      targetBrands: ['BMW Group']
    }
  },
  {
    id: 'c3',
    name: 'Emirates Travel Expo',
    client: 'Emirates',
    clientLogo: LOGOS.EMIRATES,
    category: 'Travel',
    status: 'completed',
    influencerCount: 25,
    totalReach: '88.5M',
    totalEngagement: '3.9%',
    totalValue: '$340K',
    thumbnails: [INFLUENCERS[0].avatar, INFLUENCERS[2].avatar, INFLUENCERS[3].avatar],
    trackingParams: {
      hashtags: ['#FlyEmirates', '#TravelExpo'],
      mentions: ['@emirates'],
      keywords: ['Travel', 'Aviation', 'Dubai'],
      targetBrands: ['Emirates']
    }
  },
  {
    id: 'c4',
    name: 'Nike Run Club DXB',
    client: 'Nike',
    clientLogo: LOGOS.NIKE,
    category: 'Sports',
    status: 'active',
    influencerCount: 15,
    totalReach: '32.1M',
    totalEngagement: '5.5%',
    totalValue: '$210K',
    thumbnails: [INFLUENCERS[0].avatar, INFLUENCERS[3].avatar, INFLUENCERS[4].avatar],
    trackingParams: {
      hashtags: ['#NikeRunClub', '#JustDoIt'],
      mentions: ['@nike', '@nikedxb'],
      keywords: ['Running', 'Marathons', 'Fitness'],
      targetBrands: ['Nike']
    }
  }
];

export const BRANDS: Brand[] = [
  {
    id: 'b1',
    name: 'Nike',
    logo: LOGOS.NIKE,
    socials: [
      { platform: 'instagram', count: '300M', posts: 1200 },
      { platform: 'x', count: '9.8M', posts: 5000 }
    ],
    influencers: [INFLUENCERS[0].avatar, INFLUENCERS[3].avatar, INFLUENCERS[4].avatar],
    engagement: '1.2%',
    avgReach: '50M',
    mediaValue: '$ 1.2M'
  },
  {
    id: 'b3',
    name: 'Emirates',
    logo: LOGOS.EMIRATES,
    socials: [
      { platform: 'instagram', count: '6.8M', posts: 450 },
      { platform: 'tiktok', count: '1.2M', posts: 120 }
    ],
    influencers: [INFLUENCERS[0].avatar, INFLUENCERS[2].avatar, INFLUENCERS[3].avatar],
    engagement: '3.1%',
    avgReach: '25M',
    mediaValue: '$ 1.5M'
  },
  {
    id: 'b4',
    name: 'Apple',
    logo: LOGOS.APPLE,
    socials: [
      { platform: 'instagram', count: '32M', posts: 120 },
      { platform: 'youtube', count: '18M', posts: 450 }
    ],
    influencers: [INFLUENCERS[0].avatar, INFLUENCERS[2].avatar, INFLUENCERS[3].avatar],
    engagement: '3.8%',
    avgReach: '85M',
    mediaValue: '$ 2.5M'
  },
  {
    id: 'b5',
    name: 'Adidas',
    logo: LOGOS.ADIDAS,
    socials: [
      { platform: 'instagram', count: '28M', posts: 3200 },
      { platform: 'tiktok', count: '12M', posts: 900 }
    ],
    influencers: [INFLUENCERS[1].avatar, INFLUENCERS[4].avatar],
    engagement: '2.1%',
    avgReach: '22M',
    mediaValue: '$ 670K'
  },
  {
    id: 'b6',
    name: 'Coca-Cola',
    logo: LOGOS.COCA_COLA,
    socials: [
      { platform: 'facebook', count: '100M', posts: 15000 },
      { platform: 'instagram', count: '3M', posts: 800 }
    ],
    influencers: [INFLUENCERS[1].avatar],
    engagement: '1.5%',
    avgReach: '45M',
    mediaValue: '$ 1.1M'
  },
  {
    id: 'b7',
    name: 'Pepsi',
    logo: LOGOS.PEPSI,
    socials: [
      { platform: 'instagram', count: '3.5M', posts: 450 },
      { platform: 'facebook', count: '38M', posts: 1200 }
    ],
    influencers: [INFLUENCERS[2].avatar, INFLUENCERS[1].avatar, INFLUENCERS[4].avatar],
    engagement: '1.8%',
    avgReach: '28M',
    mediaValue: '$ 620K'
  }
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'm1',
    platform: 'instagram',
    type: 'reel',
    influencerId: '1',
    brandId: 'b1',
    campaignId: 'c4',
    thumbnail: INFLUENCERS[0].avatar,
    caption: 'Morning run prep with Nike Run Club DXB.',
    publishedAt: '2026-07-12',
    engagement: 64200,
    reach: 1240000,
    impressions: 1880000,
    value: 18400,
    status: 'active'
  },
  {
    id: 'm2',
    platform: 'tiktok',
    type: 'video',
    influencerId: '5',
    brandId: 'b1',
    campaignId: 'c4',
    thumbnail: INFLUENCERS[4].avatar,
    caption: 'Creator challenge recap from the DXB run route.',
    publishedAt: '2026-07-10',
    engagement: 38600,
    reach: 920000,
    impressions: 1410000,
    value: 12600,
    status: 'active'
  },
  {
    id: 'm3',
    platform: 'instagram',
    type: 'story',
    influencerId: '3',
    brandId: 'b7',
    campaignId: 'c1',
    thumbnail: INFLUENCERS[2].avatar,
    caption: 'Pepsi Summer behind-the-scenes story set.',
    publishedAt: '2026-07-08',
    engagement: 27400,
    reach: 780000,
    impressions: 1010000,
    value: 9400,
    status: 'archived'
  },
  {
    id: 'm4',
    platform: 'youtube',
    type: 'short',
    influencerId: '2',
    brandId: 'b6',
    campaignId: 'c1',
    thumbnail: INFLUENCERS[1].avatar,
    caption: 'Short-form refresh moment for summer beverage content.',
    publishedAt: '2026-07-06',
    engagement: 21800,
    reach: 540000,
    impressions: 830000,
    value: 7100,
    status: 'active'
  },
  {
    id: 'm5',
    platform: 'facebook',
    type: 'post',
    influencerId: '3',
    brandId: 'b3',
    campaignId: 'c3',
    thumbnail: INFLUENCERS[2].avatar,
    caption: 'Family travel recap from Emirates Travel Expo.',
    publishedAt: '2026-06-30',
    engagement: 45200,
    reach: 1350000,
    impressions: 2100000,
    value: 16200,
    status: 'active'
  },
  {
    id: 'm6',
    platform: 'snapchat',
    type: 'story',
    influencerId: '4',
    brandId: 'b3',
    campaignId: 'c3',
    thumbnail: INFLUENCERS[3].avatar,
    caption: 'Airport lounge story sequence for travel intent.',
    publishedAt: '2026-06-28',
    engagement: 16400,
    reach: 410000,
    impressions: 690000,
    value: 5200,
    status: 'archived'
  },
  {
    id: 'm7',
    platform: 'instagram',
    type: 'carousel',
    influencerId: '1',
    brandId: 'b4',
    campaignId: 'c2',
    thumbnail: INFLUENCERS[0].avatar,
    caption: 'Creator toolkit carousel featuring premium mobile workflow.',
    publishedAt: '2026-06-25',
    engagement: 32800,
    reach: 870000,
    impressions: 1280000,
    value: 11800,
    status: 'active'
  },
  {
    id: 'm8',
    platform: 'x',
    type: 'post',
    influencerId: '5',
    brandId: 'b5',
    campaignId: 'c4',
    thumbnail: INFLUENCERS[4].avatar,
    caption: 'Live event update with performance apparel mentions.',
    publishedAt: '2026-06-20',
    engagement: 12400,
    reach: 330000,
    impressions: 510000,
    value: 3600,
    status: 'active'
  }
];
