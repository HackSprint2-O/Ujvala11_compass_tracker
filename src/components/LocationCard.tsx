import { Calendar, MapPin, Tag } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { LocationWithDetails } from '../types/database';

interface LocationCardProps {
  location: LocationWithDetails;
  onClick: () => void;
}

export function LocationCard({ location, onClick }: LocationCardProps) {
  const IconComponent = (Icons as any)[location.category.icon] || MapPin;
  const primaryImage = location.images.find((img) => img.is_primary) || location.images[0];

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden bg-slate-200">
        {primaryImage ? (
          <img
            src={primaryImage.image_url}
            alt={location.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <IconComponent className="w-16 h-16 text-slate-400" />
          </div>
        )}
        <div
          className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-white text-sm font-medium shadow-lg flex items-center gap-1.5"
          style={{ backgroundColor: location.category.color }}
        >
          <IconComponent className="w-4 h-4" />
          {location.category.name}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1">
          {location.name}
        </h3>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {location.description}
        </p>

        {location.is_event && location.event_date && (
          <div className="flex items-center gap-2 text-sm text-green-600 mb-3 font-medium">
            <Calendar className="w-4 h-4" />
            {new Date(location.event_date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })}
          </div>
        )}

        {location.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-4 h-4 text-slate-400" />
            {location.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
            {location.tags.length > 3 && (
              <span className="text-xs text-slate-500">+{location.tags.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
