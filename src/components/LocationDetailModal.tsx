import { X, MapPin, Calendar, Tag, Navigation, User } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { LocationWithDetails } from '../types/database';

interface LocationDetailModalProps {
  location: LocationWithDetails | null;
  onClose: () => void;
}

export function LocationDetailModal({ location, onClose }: LocationDetailModalProps) {
  if (!location) return null;

  const IconComponent = (Icons as any)[location.category.icon] || MapPin;
  const primaryImage = location.images.find((img) => img.is_primary) || location.images[0];
  const otherImages = location.images.filter((img) => img.id !== primaryImage?.id);

  const getDirectionsUrl = () => {
    return `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`;
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-slate-900">{location.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {primaryImage && (
            <div className="mb-6 rounded-xl overflow-hidden">
              <img
                src={primaryImage.image_url}
                alt={location.name}
                className="w-full h-96 object-cover"
              />
            </div>
          )}

          <div className="mb-6">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-medium mb-4"
              style={{ backgroundColor: location.category.color }}
            >
              <IconComponent className="w-5 h-5" />
              {location.category.name}
            </div>

            <p className="text-slate-700 text-lg leading-relaxed">{location.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
              <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium text-slate-900 mb-1">Location</div>
                <div className="text-sm text-slate-600">
                  {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                </div>
              </div>
            </div>

            {location.is_event && location.event_date && (
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                <Calendar className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-slate-900 mb-1">Event Date</div>
                  <div className="text-sm text-slate-600">
                    {new Date(location.event_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            )}

            {location.contributor_name && (
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                <User className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-slate-900 mb-1">Added by</div>
                  <div className="text-sm text-slate-600">{location.contributor_name}</div>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
              <Calendar className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium text-slate-900 mb-1">Added on</div>
                <div className="text-sm text-slate-600">
                  {new Date(location.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>
            </div>
          </div>

          {location.tags.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-5 h-5 text-slate-600" />
                <h3 className="font-semibold text-slate-900">Tags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {location.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {otherImages.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-slate-900 mb-3">More Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {otherImages.map((image) => (
                  <div key={image.id} className="rounded-lg overflow-hidden">
                    <img
                      src={image.image_url}
                      alt="Location"
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <a
              href={getDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
            <button
              onClick={onClose}
              className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
