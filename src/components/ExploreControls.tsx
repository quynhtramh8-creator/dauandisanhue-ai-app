import { LayoutGrid, Map, Search, X } from 'lucide-react';
import { FilterCategory, HERITAGE_CATEGORIES } from '../data/huePlaces';

export type ExploreViewMode = 'grid' | 'map';

interface ExploreControlsProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  categoryCounts: Record<FilterCategory, number>;
  viewMode: ExploreViewMode;
  onViewModeChange: (mode: ExploreViewMode) => void;
  filteredCount: number;
}

export function ExploreControls({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  viewMode,
  onViewModeChange,
  filteredCount,
}: ExploreControlsProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
            Khám phá Cố đô
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Hiển thị <span className="tabular-nums font-medium text-stone-900">{filteredCount}</span> địa điểm phù hợp để thêm vào lịch trình.
          </p>
        </div>

        <div
          role="group"
          aria-label="Chế độ hiển thị"
          className="inline-flex items-center self-start rounded-lg border border-stone-200 bg-stone-100/80 p-1"
        >
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-white text-[#1E3A5F] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Lưới khám phá</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('map')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'map'
                ? 'bg-white text-[#1E3A5F] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Map className="h-4 w-4" />
            <span>Bản đồ tương tác</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm địa điểm, món ăn, triều đại..."
            aria-label="Tìm kiếm địa điểm tại Huế"
            className="w-full rounded-lg border border-stone-200 bg-white py-2.5 pl-10 pr-9 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-[#1E3A5F] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Lọc theo danh mục"
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-100/70 p-1"
        >
          {HERITAGE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1E3A5F] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`tabular-nums text-xs ${
                    isActive ? 'text-[#9A5B13]' : 'text-stone-400'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
