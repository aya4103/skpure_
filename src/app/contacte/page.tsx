import React from 'react';
import { ContactSection } from '../../components/ContactSection';
import { useStore } from '../../context/StoreContext';

export default function ContactePage() {
  const { prefilledContactProduct } = useStore();

  return <ContactSection prefilledProduct={prefilledContactProduct} />;
}
