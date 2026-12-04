import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Clock,
  Copy,
  Eye,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ITINERARY_PRESETS } from '../data/huePlaces';
import { HuePlace, ItineraryPreset } from '../types/heritage';
import {
  buildItinerarySummaryText,
  formatDurationVi,
  formatMinutesToClock,
  parseTimeToMinutes,
} from '../utils/timeFormat';

interface ItineraryPanelProps {
  places: HuePlace[];
  startTime: string;
  onStartTimeChange: (time: string) => void;
  onMovePlace: (index: number, direction: 'up' | 'down') => void;
  onRemovePlace: (placeId: string) => void;
  onClearAll: () => void;
  onApplyPreset: (preset: ItineraryPreset) => void;
  onInspectPlace: (place: HuePlace) => void;
}

export function ItineraryPanel({
  places,
  startTime,
  onStartTimeChange,
  onMovePlace,
  onRemovePlace,
  onClearAll,
  onApplyPreset,
  onInspectPlace,
}: ItineraryPanelProps) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const totalMinutes = places.reduce((sum, p) => sum + p.durationMinutes, 0);
  const summaryText = buildItinerarySummaryText(places, startTime);

  const handleCopy = async () => {
    if (places.length === 0) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  let runningMinutes = parseTimeToMinutes(startTime);

  return (
    <aside
      aria-label="Lộ trình của tôi"
      className="flex flex-col rounded-xl border border-stone-200 bg-white"
    >
      <div className="border-b border-stone-200 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#9A5B13]">
              Kế hoạch cá nhân
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
              Lộ trình của tôi
            </h2>
          </div>

          {places.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Xóa hết</span>
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4">
          <div>
            <span className="block text-xs text-stone-500">Tổng thời gian dự kiến</span>
            <span className="mt-0.5 block font-serif text-lg font-semibold text-[#1E3A5F] tabular-nums">
              {formatDurationVi(totalMinutes)}
            </span>
            <span className="text-xs text-stone-500 tabular-nums">
              {places.length} điểm đến
            </span>
          </div>

          <div>
            <label
              htmlFor="itinerary-start-time"
              className="block text-xs text-stone-500"
            >
              Giờ bắt đầu
            </label>
            <div className="mt-1 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-stone-400 shrink-0" />
              <input
                id="itinerary-start-time"
                type="time"
                value={startTime}
                onChange={(e) => onStartTimeChange(e.target.value || '08:00')}
                className="w-full rounded-md border border-stone-200 bg-[#FAF8F4] px-2 py-1 text-xs sm:text-sm font-medium text-stone-800 tabular-nums focus:border-[#1E3A5F] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        {places.length === 0 ? (
          <div className="space-y-4 py-2">
            <p className="text-sm leading-relaxed text-stone-600">
              Chưa có địa điểm nào trong lộ trình. Hãy bấm{' '}
              <span className="font-medium text-stone-900">“Thêm lộ trình”</span> ở danh sách hoặc chọn nhanh gợi ý dưới đây:
            </p>

            <div className="space-y-2.5">
              {ITINERARY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset)}
                  className="w-full rounded-lg border border-stone-200 bg-[#FAF8F4] p-3 text-left transition-colors hover:border-[#1E3A5F] hover:bg-white cursor-pointer"
                >
                  <span className="block text-sm font-semibold text-[#1E3A5F]">
                    {preset.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-stone-600">
                    {preset.description} · {preset.placeIds.length} chặng
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="divide-y divide-stone-100">
            {places.map((place, index) => {
              const slotStart = formatMinutesToClock(runningMinutes);
              const slotEnd = formatMinutesToClock(runningMinutes + place.durationMinutes);
              runningMinutes += place.durationMinutes;

              return (
                <li
                  key={place.id}
                  className="flex items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1E3A5F]/10 font-mono text-xs font-medium text-[#1E3A5F] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onInspectPlace(place)}
                        className="text-left text-sm font-semibold text-[#1C1917] hover:text-[#1E3A5F] hover:underline underline-offset-2 cursor-pointer"
                      >
                        {place.name}
                      </button>

                      <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
                        <span className="font-medium text-[#9A5B13]">{place.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {slotStart} – {slotEnd}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatDurationVi(place.durationMinutes)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onMovePlace(index, 'up')}
                      disabled={index === 0}
                      aria-label={`Đưa ${place.name} lên trước`}
                      className="rounded p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onMovePlace(index, 'down')}
                      disabled={index === places.length - 1}
                      aria-label={`Đưa ${place.name} xuống sau`}
                      className="rounded p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemovePlace(place.id)}
                      aria-label={`Xóa ${place.name} khỏi lộ trình`}
                      className="rounded p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {places.length > 0 && (
        <div className="border-t border-stone-200 bg-[#FAF8F4] p-4 sm:p-5 space-y-2.5 rounded-b-xl">
          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A5F] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#162C49] whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Đã sao chép lộ trình!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Sao chép tóm tắt lộ trình</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-600 hover:border-stone-300 hover:text-stone-900 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{showPreview ? 'Ẩn bản xem trước văn bản' : 'Xem trước văn bản chia sẻ'}</span>
          </button>

          {showPreview && (
            <pre className="max-h-52 overflow-y-auto whitespace-pre-wrap rounded-lg border border-stone-200 bg-white p-3 font-mono text-[11px] leading-relaxed text-stone-700">
              {summaryText}
            </pre>
          )}
        </div>
      )}
    </aside>
  );
}
