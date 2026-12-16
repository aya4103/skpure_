import React from 'react';
import { Hero } from '../components/Hero';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const { showPromoBanner, dismissPromoBanner, setIsPromosModalOpen } = useStore();

  return (
    <Hero
      showPromoBanner={showPromoBanner}
      onDismissPromoBanner={dismissPromoBanner}
      onOpenPromoModal={() => setIsPromosModalOpen(true)}
    />
  );
}
