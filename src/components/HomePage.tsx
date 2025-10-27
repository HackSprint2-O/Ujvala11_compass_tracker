import { useEffect, useState } from 'react';
import { MapPin, Calendar, TrendingUp, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { LocationWithDetails } from '../types/database';
import { LocationCard } from './LocationCard';
import bgImage from '../../assets/bg1.jpg';

interface HomePageProps {
  onNavigate: (page: 'map' | 'add') => void;
  onLocationClick: (location: LocationWithDetails) => void;
}

export function HomePage({ onNavigate, onLocationClick }: HomePageProps) {
  const [stats, setStats] = useState({ total: 0, events: 0, recent: 0 });
  const [featuredLocations, setFeaturedLocations] = useState<LocationWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: locations, error } = await supabase
        .from('locations')
        .select(`
          *,
          category:categories(*),
          images:location_images(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const locationsWithDetails = locations as unknown as LocationWithDetails[];

      const eventsCount = locationsWithDetails.filter((l) => l.is_event).length;
      const recentCount = locationsWithDetails.filter(
        (l) => new Date(l.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length;

      setStats({
        total: locationsWithDetails.length,
        events: eventsCount,
        recent: recentCount,
      });

      setFeaturedLocations(locationsWithDetails.slice(0, 6));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div
        className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-28 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.9), rgba(29, 78, 216, 0.9)), url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Govt Engineering college Hassan, Discover Your Campus
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Explore locations, find events, and navigate your college like never before
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('map')}
              className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <MapPin className="w-6 h-6" />
              Explore Interactive Map
            </button>
            <button
              onClick={() => onNavigate('add')}
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors shadow-lg flex items-center justify-center gap-2 border-2 border-white"
            >
              <ArrowRight className="w-6 h-6" />
              Add a Location
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-600">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-10 h-10 text-blue-600" />
              <span className="text-4xl font-bold text-slate-900">{stats.total}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Total Locations</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-600">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-10 h-10 text-green-600" />
              <span className="text-4xl font-bold text-slate-900">{stats.events}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Active Events</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-orange-600">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-10 h-10 text-orange-600" />
              <span className="text-4xl font-bold text-slate-900">{stats.recent}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Added This Week</h3>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Featured Locations</h2>
            <button
              onClick={() => onNavigate('map')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
            >
              View All
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-md h-72 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredLocations.map((location) => (
                <LocationCard
                  key={location.id}
                  location={location}
                  onClick={() => onLocationClick(location)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
