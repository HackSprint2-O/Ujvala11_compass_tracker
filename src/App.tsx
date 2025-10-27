import { useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { MapPage } from './components/MapPage';
import { AddLocationPage } from './components/AddLocationPage';
import { AboutPage } from './components/AboutPage';
import { LocationDetailModal } from './components/LocationDetailModal';
import type { LocationWithDetails } from './types/database';

type Page = 'home' | 'map' | 'add' | 'about';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedLocation, setSelectedLocation] = useState<LocationWithDetails | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setSearchQuery('');
  };

  const handleLocationClick = (location: LocationWithDetails) => {
    setSelectedLocation(location);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (currentPage !== 'map') {
      setCurrentPage('map');
    }
  };

  return (
    <>
      <Layout
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onSearch={currentPage === 'map' ? handleSearch : undefined}
      >
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onLocationClick={handleLocationClick} />
        )}
        {currentPage === 'map' && (
          <MapPage onLocationClick={handleLocationClick} searchQuery={searchQuery} />
        )}
        {currentPage === 'add' && <AddLocationPage />}
        {currentPage === 'about' && <AboutPage />}
      </Layout>

      {selectedLocation && (
        <LocationDetailModal
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
        />
      )}
    </>
  );
}

export default App;
