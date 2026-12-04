import { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ExploreControls, ExploreViewMode } from './components/ExploreControls';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HueInteractiveMap } from './components/HueInteractiveMap';
import { ItineraryPanel } from './components/ItineraryPanel';
import { PlaceCard } from './components/PlaceCard';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import {
  FilterCategory,
  HERITAGE_CATEGORIES,
  HUE_PLACES,
} from './data/huePlaces';
import { HuePlace, ItineraryPreset } from './types/heritage';

const STORAGE_IDS_KEY = 'hue_heritage_itinerary_ids_v1';
const STORAGE_START_KEY = 'hue_heritage_start_time_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('Tất cả');
  const [viewMode, setViewMode] = useState<ExploreViewMode>('grid');
  const [selectedPlace, setSelectedPlace] = useState<HuePlace | null>(null);
  const [mobileItineraryOpen, setMobileItineraryOpen] = useState(false);

  const [itineraryIds, setItineraryIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_IDS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((id) => HUE_PLACES.some((p) => p.id === id));
        }
      }
    } catch {
      // ignore storage errors
    }
    return ['dai-noi-hue', 'bun-bo-va-banh-hue', 'lang-huong-thuy-xuan'];
  });

  const [startTime, setStartTime] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_START_KEY) || '08:00';
    } catch {
      return '08:00';
    }
  });

  const exploreSectionRef = useRef<HTMLElement | null>(null);
  const itineraryDesktopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_IDS_KEY, JSON.stringify(itineraryIds));
    } catch {
      // ignore storage errors
    }
  }, [itineraryIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_START_KEY, startTime);
    } catch {
      // ignore storage errors
    }
  }, [startTime]);

  const categoryCounts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = (place: HuePlace) => {
      if (!query) return true;
      return (
        place.name.toLowerCase().includes(query) ||
        place.subtitle.toLowerCase().includes(query) ||
        place.area.toLowerCase().includes(query) ||
        place.shortDescription.toLowerCase().includes(query) ||
        place.historicalContext.toLowerCase().includes(query) ||
        place.mustTry.some((item) => item.toLowerCase().includes(query))
      );
    };

    const counts = {} as Record<FilterCategory, number>;
    for (const cat of HERITAGE_CATEGORIES) {
      counts[cat] = HUE_PLACES.filter(
        (place) => matchesSearch(place) && (cat === 'Tất cả' || place.category === cat)
      ).length;
    }
    return counts;
  }, [searchQuery]);

  const filteredPlaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return HUE_PLACES.filter((place) => {
      const matchesCat =
        selectedCategory === 'Tất cả' || place.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        place.name.toLowerCase().includes(query) ||
        place.subtitle.toLowerCase().includes(query) ||
        place.area.toLowerCase().includes(query) ||
        place.shortDescription.toLowerCase().includes(query) ||
        place.historicalContext.toLowerCase().includes(query) ||
        place.mustTry.some((item) => item.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, selectedCategory]);

  const itineraryPlaces = useMemo(() => {
    return itineraryIds
      .map((id) => HUE_PLACES.find((p) => p.id === id))
      .filter((p): p is HuePlace => Boolean(p));
  }, [itineraryIds]);

  const handleToggleItinerary = (placeId: string) => {
    setItineraryIds((prev) =>
      prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
    );
  };

  const handleMovePlace = (index: number, direction: 'up' | 'down') => {
    setItineraryIds((prev) => {
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const handleRemovePlace = (placeId: string) => {
    setItineraryIds((prev) => prev.filter((id) => id !== placeId));
  };

  const handleClearAll = () => {
    setItineraryIds([]);
  };

  const handleApplyPreset = (preset: ItineraryPreset) => {
    setItineraryIds(preset.placeIds);
    setStartTime(preset.startTime);
  };

  const scrollToExplore = (mode?: ExploreViewMode) => {
    if (mode) setViewMode(mode);
    exploreSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFocusItinerary = () => {
    if (window.innerWidth < 1024) {
      setMobileItineraryOpen(true);
    } else {
      itineraryDesktopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header
        itineraryCount={itineraryPlaces.length}
        onSelectCategoryNav={(cat) => {
          setSelectedCategory(cat);
          scrollToExplore('grid');
        }}
        onOpenMap={() => scrollToExplore('map')}
        onFocusItinerary={handleFocusItinerary}
      />

      <main className="flex-1">
        <HeroSection
          totalPlaces={HUE_PLACES.length}
          onExploreGrid={() => scrollToExplore('grid')}
          onExploreMap={() => scrollToExplore('map')}
        />

        <section
          id="kham-pha"
          ref={exploreSectionRef}
          className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
        >
          <ExploreControls
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            categoryCounts={categoryCounts}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            filteredCount={filteredPlaces.length}
          />

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              {filteredPlaces.length === 0 ? (
                <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    Không tìm thấy địa điểm phù hợp
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Hãy thử đổi từ khóa tìm kiếm hoặc chọn lại danh mục “Tất cả”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('Tất cả');
                    }}
                    className="mt-5 rounded-lg bg-[#1E3A5F] px-4 py-2 text-sm font-medium text-white hover:bg-[#162C49] cursor-pointer"
                  >
                    Đặt lại bộ lọc
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {filteredPlaces.map((place) => (
                    <PlaceCard
                      key={place.id}
                      place={place}
                      isSelected={selectedPlace?.id === place.id}
                      itineraryIndex={itineraryIds.indexOf(place.id)}
                      onSelectPlace={setSelectedPlace}
                      onToggleItinerary={handleToggleItinerary}
                    />
                  ))}
                </div>
              ) : (
                <HueInteractiveMap
                  places={filteredPlaces}
                  allPlaces={HUE_PLACES}
                  selectedPlace={selectedPlace}
                  itineraryIds={itineraryIds}
                  onSelectPlace={setSelectedPlace}
                  onToggleItinerary={handleToggleItinerary}
                />
              )}
            </div>

            <div
              ref={itineraryDesktopRef}
              className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20"
            >
              <ItineraryPanel
                places={itineraryPlaces}
                startTime={startTime}
                onStartTimeChange={setStartTime}
                onMovePlace={handleMovePlace}
                onRemovePlace={handleRemovePlace}
                onClearAll={handleClearAll}
                onApplyPreset={handleApplyPreset}
                onInspectPlace={setSelectedPlace}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-6 text-xs sm:text-sm text-stone-500">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="font-serif text-sm font-medium text-stone-800">
            Khám Phá Di Sản Huế
          </span>
          <span>
            Tuyển tập điểm đến di sản, ẩm thực, làng nghề và văn hóa Cố đô Huế.
          </span>
        </div>
      </footer>

      {/* Mobile / Tablet Itinerary Drawer */}
      {mobileItineraryOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-stone-900/40 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Lộ trình của tôi"
          onClick={() => setMobileItineraryOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#FAF8F4] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-serif text-lg font-semibold text-[#1C1917]">
                Lộ trình cá nhân
              </span>
              <button
                type="button"
                onClick={() => setMobileItineraryOpen(false)}
                aria-label="Đóng bảng lộ trình"
                className="rounded-lg p-2 text-stone-600 hover:bg-stone-200/70 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ItineraryPanel
              places={itineraryPlaces}
              startTime={startTime}
              onStartTimeChange={setStartTime}
              onMovePlace={handleMovePlace}
              onRemovePlace={handleRemovePlace}
              onClearAll={handleClearAll}
              onApplyPreset={handleApplyPreset}
              onInspectPlace={(place) => {
                setMobileItineraryOpen(false);
                setSelectedPlace(place);
              }}
            />
          </div>
        </div>
      )}

      <PlaceDetailModal
        place={selectedPlace}
        inItinerary={selectedPlace ? itineraryIds.includes(selectedPlace.id) : false}
        itineraryPosition={
          selectedPlace ? itineraryIds.indexOf(selectedPlace.id) : -1
        }
        onClose={() => setSelectedPlace(null)}
        onToggleItinerary={handleToggleItinerary}
      />
    </div>
  );
}
