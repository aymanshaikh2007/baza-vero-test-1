import React from 'react';
import { Hero } from '../components/Hero';
import { BrandIntroduction } from '../components/BrandIntroduction';
import { FeaturedCollection } from '../components/FeaturedCollection';
import { PairSection } from '../components/PairSection';
import {
  BrandStory,
  EditorialCampaign,
  ProductDetailHighlights,
  SpheresSection,
} from '../components/EditorialSection';
import { Newsletter } from '../components/Newsletter';
import { AppRoute } from '../components/MegaMenu';

interface HomeProps {
  onNavigate: (route: AppRoute) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />
      <BrandIntroduction onNavigate={onNavigate} />
      <FeaturedCollection onNavigate={onNavigate} />
      <PairSection onNavigate={onNavigate} />
      <EditorialCampaign />
      <SpheresSection />
      <ProductDetailHighlights />
      <BrandStory onNavigate={onNavigate} />
      <Newsletter />
    </main>
  );
}
