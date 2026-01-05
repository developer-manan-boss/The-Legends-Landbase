export interface Property {
  id: string;
  title: string;
  location: string;
  priceRange: string;
  area: string;
  type: string;
  imageUrl: string;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}

export enum InvestmentType {
  LAND = 'Premium Land',
  VILLA = 'Luxury Villa',
  COMMERCIAL = 'High-Yield Commercial',
  MIXED = 'Mixed Use Empire'
}