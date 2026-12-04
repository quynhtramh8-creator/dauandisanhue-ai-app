import { useEffect } from 'react';
import { Check, Clock, MapPin, Plus, X } from 'lucide-react';
import { HuePlace } from '../types/heritage';
import { formatDurationVi } from '../utils/timeFormat';
import { PlaceArtwork } from './PlaceArtwork';

interface PlaceDetailModalProps {
  place: HuePlace | null;
  inItinerary: boolean;
  itineraryPosition: number;
  onClose: () => void;
  onToggleItinerary: (placeId: string) => void;
}

export function PlaceDetailModal({
  place,
  inItinerary,
  itineraryPosition,
  onClose,
  onToggleItinerary,
}: PlaceDetailModalProps) {
  useEffect(() => {
    if (!place) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [place, onClose]);

  if (!place) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-detail-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-xl flex-col bg-[#FAF8F4] shadow-2xl border-l border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span className="font-medium text-[#9A5B13]">{place.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatDurationVi(place.durationMinutes)}</span>
            <span aria-hidden="true">·</span>
            <span>{place.area}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chi tiết"
            className="rounded-lg p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <figure>
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-stone-200 bg-white">
              <PlaceArtwork place={place} className="h-full w-full" />
            </div>
            {place.imageCaption && (
              <figcaption className="mt-2 font-serif text-xs italic text-stone-500">
                {place.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="mt-5">
            <h2
              id="place-detail-title"
              className="font-serif text-2xl font-semibold leading-tight text-[#1C1917] sm:text-3xl text-balance"
            >
              {place.name}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-stone-600">{place.subtitle}</p>

            <div className="mt-4 grid grid-cols-1 gap-2 border-y border-stone-200 py-3 text-xs sm:grid-cols-2 text-stone-600">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3A5F]" />
                <span>{place.addressHint}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3A5F]" />
                <span>Giờ đẹp nhất: {place.bestTime}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            <section>
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                Bối cảnh lịch sử
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-stone-700">
                {place.historicalContext}
              </p>
            </section>

            <section className="border-y border-stone-200 bg-white/70 px-4 py-4 sm:px-5">
              <h3 className="font-serif text-lg font-semibold text-[#1E3A5F]">
                Câu chuyện nổi bật
              </h3>
              <p className="mt-2 font-serif text-[15px] sm:text-base italic leading-relaxed text-stone-800">
                “{place.featuredStory}”
              </p>
            </section>

            <section>
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                Mẹo tham quan hữu ích
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-stone-700">
                {place.visitingTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="tabular-nums font-mono text-xs font-medium text-[#9A5B13] pt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="pb-4">
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                Món &amp; trải nghiệm nên thử
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone-700">
                {place.mustTry.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 border-b border-stone-200/70 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E3A5F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-stone-200 bg-white px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Đóng
          </button>

          <button
            type="button"
            onClick={() => onToggleItinerary(place.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              inItinerary
                ? 'bg-stone-100 text-[#1E3A5F] hover:bg-stone-200'
                : 'bg-[#1E3A5F] text-white hover:bg-[#162C49]'
            }`}
          >
            {inItinerary ? (
              <>
                <Check className="h-4 w-4" />
                <span>Đã thêm (Chặng {itineraryPosition + 1}) · Bỏ ra</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>Thêm vào lộ trình</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
