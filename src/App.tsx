import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { LoadingScreen } from './components/common/LoadingScreen';
import { PublicLayout } from './components/common/PublicLayout';
import { ComparisonDrawer } from './components/property/ComparisonDrawer';

import { HomePage } from './pages/public/HomePage';
import { PropertiesPage } from './pages/public/PropertiesPage';
import { PropertyDetailPage } from './pages/public/PropertyDetailPage';
import { DevelopersDirectoryPage, DeveloperProfilePage } from './pages/public/DevelopersPage';
import { LocationsDirectoryPage, LocationProfilePage } from './pages/public/LocationsPage';
import { PropertyTypesPage } from './pages/public/PropertyTypesPage';
import { JournalDirectoryPage, ArticleDetailPage } from './pages/public/JournalPage';
import {
  AboutPage,
  ContactPage,
  InvestmentGuidePage,
  ServicesPage,
} from './pages/public/StaticPages';

import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminPropertiesPage } from './pages/admin/AdminPropertiesPage';
import { PropertyWizardPage } from './pages/admin/PropertyWizardPage';
import { AiListingAssistantPage } from './pages/admin/AiListingAssistantPage';
import { ImportExportPage } from './pages/admin/ImportExportPage';
import {
  AdminAnalyticsPage,
  AdminDevelopersPage,
  AdminLeadsPage,
  AdminLocationsPage,
  AdminSettingsPage,
} from './pages/admin/AdminSecondaryPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  const [showLoader, setShowLoader] = useState(() => {
    return !sessionStorage.getItem('meridian_loaded');
  });

  const handleLoaderComplete = () => {
    sessionStorage.setItem('meridian_loaded', '1');
    setShowLoader(false);
  };

  return (
    <PlatformProvider>
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <HomePage />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/properties"
            element={
              <PublicLayout>
                <PropertiesPage />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/properties/:slug"
            element={
              <PublicLayout>
                <PropertyDetailPage />
              </PublicLayout>
            }
          />
          <Route
            path="/off-plan"
            element={
              <PublicLayout>
                <PropertiesPage
                  presetListingType="Off-Plan"
                  pageTitle="Off-Plan Developments"
                  pageSubtitle="Direct developer launches with escrow protection and staged payment plans."
                />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/resale"
            element={
              <PublicLayout>
                <PropertiesPage
                  presetListingType="Resale"
                  pageTitle="Resale Collection"
                  pageSubtitle="Ready and near-handover residences across prime communities."
                />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/rentals"
            element={
              <PublicLayout>
                <PropertiesPage
                  presetListingType="Rental"
                  pageTitle="Luxury Rentals"
                  pageSubtitle="Turnkey furnished residences available for annual lease."
                />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/commercial"
            element={
              <PublicLayout>
                <PropertiesPage
                  presetListingType="Commercial"
                  pageTitle="Commercial Properties"
                  pageSubtitle="Grade-A office floorplates and flagship canal-front retail."
                />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/developers"
            element={
              <PublicLayout>
                <DevelopersDirectoryPage />
              </PublicLayout>
            }
          />
          <Route
            path="/developers/:slug"
            element={
              <PublicLayout>
                <DeveloperProfilePage />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/locations"
            element={
              <PublicLayout>
                <LocationsDirectoryPage />
              </PublicLayout>
            }
          />
          <Route
            path="/locations/:slug"
            element={
              <PublicLayout>
                <LocationProfilePage />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/property-types"
            element={
              <PublicLayout>
                <PropertyTypesPage />
              </PublicLayout>
            }
          />
          <Route
            path="/property-types/:slug"
            element={
              <PublicLayout>
                <PropertyTypesPage />
                <ComparisonDrawer />
              </PublicLayout>
            }
          />
          <Route
            path="/services"
            element={
              <PublicLayout>
                <ServicesPage />
              </PublicLayout>
            }
          />
          <Route
            path="/investment-guide"
            element={
              <PublicLayout>
                <InvestmentGuidePage />
              </PublicLayout>
            }
          />
          <Route
            path="/journal"
            element={
              <PublicLayout>
                <JournalDirectoryPage />
              </PublicLayout>
            }
          />
          <Route
            path="/journal/:slug"
            element={
              <PublicLayout>
                <ArticleDetailPage />
              </PublicLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PublicLayout>
                <ContactPage />
              </PublicLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PublicLayout>
                <AboutPage />
              </PublicLayout>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminLayout>
                <AdminOverviewPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/properties"
            element={
              <AdminLayout>
                <AdminPropertiesPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/properties/new"
            element={
              <AdminLayout>
                <PropertyWizardPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/properties/:id/edit"
            element={
              <AdminLayout>
                <PropertyWizardPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/developers"
            element={
              <AdminLayout>
                <AdminDevelopersPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/locations"
            element={
              <AdminLayout>
                <AdminLocationsPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/leads"
            element={
              <AdminLayout>
                <AdminLeadsPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/import-export"
            element={
              <AdminLayout>
                <ImportExportPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/ai-listing"
            element={
              <AdminLayout>
                <AiListingAssistantPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <AdminLayout>
                <AdminAnalyticsPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <AdminLayout>
                <AdminSettingsPage />
              </AdminLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </PlatformProvider>
  );
}

export default App;
