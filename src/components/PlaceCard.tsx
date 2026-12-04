import { Check, Plus } from 'lucide-react';
import { HuePlace } from '../types/heritage';
import { formatDurationVi } from '../utils/timeFormat';
import { PlaceArtwork } from './PlaceArtwork';

interface PlaceCardProps {
  place: HuePlace;
  isSelected: boolean;
  itineraryIndex: number; // -1 if not in itinerary
  onSelectPlace: (place: HuePlace) => void;
  onToggleItinerary: (placeId: string) => void;
}

export function PlaceCard({
  place,
  isSelected,
  itineraryIndex,
  onSelectPlace,
  onToggleItinerary,
}: PlaceCardProps) {
  const inItinerary = itineraryIndex >= 0;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border bg-white transition-colors duration-200 ${
        isSelected
          ? 'border-[#1E3A5F] ring-1 ring-[#1E3A5F]'
          : 'border-stone-200/90 hover:border-stone-400'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelectPlace(place)}
        className="relative block aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3A5F] cursor-pointer"
      >
        <PlaceArtwork place={place} className="h-full w-full" />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
            <span className="font-medium text-[#9A5B13]">{place.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDurationVi(place.durationMinutes)}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[160px]">{place.area}</span>
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#1C1917]">
            <button
              type="button"
              onClick={() => onSelectPlace(place)}
              className="text-left transition-colors hover:text-[#1E3A5F] focus-visible:outline-none focus-visible:underline cursor-pointer"
            >
              {place.name}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-stone-600 line-clamp-2">
            {place.shortDescription}
          </p>

          <p className="mt-2.5 border-t border-stone-100 pt-2.5 text-xs leading-relaxed text-stone-500 line-clamp-2">
            <span className="font-medium text-stone-700">Bối cảnh: </span>
            {place.historicalContext}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-3.5">
          <button
            type="button"
            onClick={() => onSelectPlace(place)}
            className="text-xs sm:text-sm font-medium text-[#1E3A5F] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem chi tiết
          </button>

          <button
            type="button"
            onClick={() => onToggleItinerary(place.id)}
            aria-pressed={inItinerary}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              inItinerary
                ? 'bg-[#1E3A5F]/10 text-[#1E3A5F] hover:bg-[#1E3A5F]/15'
                : 'bg-[#1E3A5F] text-white hover:bg-[#162C49]'
            }`}
          >
            {inItinerary ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span className="tabular-nums">Chặng {itineraryIndex + 1} · Đã thêm</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm lộ trình</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
