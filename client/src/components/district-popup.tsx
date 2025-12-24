import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DistrictData } from '@/lib/geojson-utils';

interface DistrictPopupProps {
  district: DistrictData;
  onClose?: () => void;
}

interface DataItem {
  label: string;
  value: string;
  category: 'basic' | 'flood' | 'landslide';
}

export function DistrictPopup({ district, onClose }: DistrictPopupProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const dataItems: DataItem[] = [
    {
      label: 'District Name',
      value: district.gaul2_name,
      category: 'basic',
    },
    {
      label: 'Province',
      value: district.gaul1_name,
      category: 'basic',
    },
    {
      label: 'District Area',
      value: '2,450 Ha',
      category: 'basic',
    },
    {
      label: 'Flood Area',
      value: '320 Ha',
      category: 'flood',
    },
    {
      label: 'Flood + Palm Oil',
      value: '85 Ha',
      category: 'flood',
    },
    {
      label: 'Flood + Cocoa',
      value: '120 Ha',
      category: 'flood',
    },
    {
      label: 'Flood + Rubber',
      value: '45 Ha',
      category: 'flood',
    },
    {
      label: 'Flood + Coffee',
      value: '70 Ha',
      category: 'flood',
    },
    {
      label: 'Landslide Area',
      value: '180 Ha',
      category: 'landslide',
    },
    {
      label: 'Landslide + Palm Oil',
      value: '25 Ha',
      category: 'landslide',
    },
    {
      label: 'Landslide + Cocoa',
      value: '55 Ha',
      category: 'landslide',
    },
    {
      label: 'Landslide + Rubber',
      value: '30 Ha',
      category: 'landslide',
    },
    {
      label: 'Landslide + Coffee',
      value: '70 Ha',
      category: 'landslide',
    },
  ];

  const itemsPerPage = 4;
  const totalPages = Math.ceil(dataItems.length / itemsPerPage);
  const startIdx = currentPage * itemsPerPage;
  const currentItems = dataItems.slice(startIdx, startIdx + itemsPerPage);

  const categoryColors = {
    basic: '#8B5C2A',
    flood: '#3B82F6',
    landslide: '#B45309',
  };

  return (
    <div
      className="bg-white rounded-xl shadow-2xl border border-gray-200 p-5 min-w-[300px] max-w-[400px]"
      data-testid="popup-district"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3
          className="font-bold text-lg"
          style={{ color: categoryColors.basic }}
          data-testid="text-district-name"
        >
          {district.gaul2_name}
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition"
          data-testid="button-close-popup"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Content Items */}
      <div className="space-y-3 mb-4">
        {currentItems.map((item, idx) => {
          const bgColor =
            item.category === 'basic'
              ? 'bg-gray-50'
              : item.category === 'flood'
                ? 'bg-blue-50'
                : 'bg-amber-50';
          const labelColor = categoryColors[item.category];

          return (
            <div
              key={startIdx + idx}
              className={`${bgColor} p-3 rounded-lg border border-gray-100`}
              data-testid={`item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: labelColor }}
              >
                {item.label}
              </div>
              <div className="text-base font-bold text-gray-900">
                {item.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <button
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            data-testid="button-prev-page"
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="text-xs font-medium text-gray-600" data-testid="text-pagination">
            Page {currentPage + 1} of {totalPages}
          </div>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage === totalPages - 1}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            data-testid="button-next-page"
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
