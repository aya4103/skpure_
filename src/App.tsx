/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import RootLayout from './app/layout';
import HomePage from './app/page';
import CatalegPage from './app/cataleg/page';
import QuiSomPage from './app/qui-som/page';
import BlogPage from './app/blog/page';
import TrackingPage from './app/tracking/page';
import ContactePage from './app/contacte/page';

function PageRouter() {
  const { pathname } = useStore();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/cataleg':
      return <CatalegPage />;
    case '/qui-som':
      return <QuiSomPage />;
    case '/blog':
      return <BlogPage />;
    case '/tracking':
      return <TrackingPage />;
    case '/contacte':
      return <ContactePage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <StoreProvider>
      <RootLayout>
        <PageRouter />
      </RootLayout>
    </StoreProvider>
  );
}
