import { useState } from 'react';
import { Check, Minus, Plus, RotateCcw } from 'lucide-react';
import { HeritageCategory, HuePlace } from '../types/heritage';
import { formatDurationVi } from '../utils/timeFormat';

interface HueInteractiveMapProps {
  places: HuePlace[];
  allPlaces: HuePlace[];
  selectedPlace: HuePlace | null;
  itineraryIds: string[];
  onSelectPlace: (place: HuePlace) => void;
  onToggleItinerary: (placeId: string) => void;
}

const CATEGORY_MARKER_COLORS: Record<HeritageCategory, string> = {
  'Di tích': '#1E3A5F',
  'Ẩm thực': '#B45309',
  'Làng nghề': '#0F766E',
  'Văn hóa': '#7C2D12',
};

export function HueInteractiveMap({
  places,
  allPlaces,
  selectedPlace,
  itineraryIds,
  onSelectPlace,
  onToggleItinerary,
}: HueInteractiveMapProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [focusedPin, setFocusedPin] = useState<HuePlace | null>(
    selectedPlace ?? places[0] ?? null
  );

  const itineraryPlaces = itineraryIds
    .map((id) => allPlaces.find((p) => p.id === id))
    .filter((p): p is HuePlace => Boolean(p));

  const routePoints = itineraryPlaces
    .map((p) => `${p.coordinates.x},${p.coordinates.y}`)
    .join(' ');

  const activePreview =
    focusedPin && places.some((p) => p.id === focusedPin.id)
      ? focusedPin
      : selectedPlace && places.some((p) => p.id === selectedPlace.id)
        ? selectedPlace
        : places[0] ?? null;

  const handlePinClick = (place: HuePlace) => {
    setFocusedPin(place);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
          <span className="font-medium text-stone-900">Bản đồ phân bố di sản Huế</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E3A5F]" />
            Di tích
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#B45309]" />
            Ẩm thực
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
            Làng nghề
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#7C2D12]" />
            Văn hóa
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
            aria-label="Thu nhỏ bản đồ"
            className="rounded-md border border-stone-200 bg-stone-50 p-1.5 text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
            aria-label="Phóng to bản đồ"
            className="rounded-md border border-stone-200 bg-stone-50 p-1.5 text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Đặt lại tỉ lệ bản đồ"
            className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Mặc định</span>
          </button>
        </div>
      </div>

      <div className="relative h-[430px] sm:h-[490px] w-full overflow-auto bg-[#F4F0E7]">
        <div
          className="relative h-full w-full min-w-[680px] transition-transform duration-200 ease-out origin-center"
          style={{ transform: `scale(${zoom})` }}
        >
          <svg
            viewBox="0 0 1000 620"
            className="h-full w-full select-none"
            role="img"
            aria-label="Bản đồ tương tác các điểm di sản và ẩm thực tại Huế"
          >
            <defs>
              <pattern
                id="mapGrid"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 50 0 L 0 0 0 50"
                  fill="none"
                  stroke="#E5DEC9"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>

            <rect width="1000" height="620" fill="#F4F0E7" />
            <rect width="1000" height="620" fill="url(#mapGrid)" />

            {/* Subtle elevation hills in SW */}
            <ellipse cx="220" cy="460" rx="180" ry="110" fill="#EAE4D3" />
            <ellipse cx="350" cy="545" rx="140" ry="70" fill="#EAE4D3" />

            {/* Kinh Thanh (Imperial Citadel) Square */}
            <g opacity="0.85">
              <rect
                x="395"
                y="175"
                width="150"
                height="118"
                rx="4"
                fill="#EFEAE0"
                stroke="#B8AE99"
                strokeWidth="2"
              />
              <rect
                x="426"
                y="204"
                width="88"
                height="70"
                rx="2"
                fill="#E8E0D0"
                stroke="#C2B7A1"
                strokeWidth="1.2"
              />
              <text
                x="470"
                y="196"
                textAnchor="middle"
                className="fill-stone-600 text-[11px] font-medium"
              >
                KINH THÀNH HUẾ
              </text>
            </g>

            {/* Perfume River (Song Huong) */}
            <path
              d="M -20 430 C 80 390, 140 315, 215 280 C 285 248, 345 315, 455 322 C 565 328, 635 280, 735 232 C 835 184, 920 135, 1020 98"
              fill="none"
              stroke="#C4D8E8"
              strokeWidth="36"
              strokeLinecap="round"
            />
            <path
              d="M -20 430 C 80 390, 140 315, 215 280 C 285 248, 345 315, 455 322 C 565 328, 635 280, 735 232 C 835 184, 920 135, 1020 98"
              fill="none"
              stroke="#9FBED6"
              strokeWidth="1.5"
              strokeDasharray="8 6"
            />

            {/* Song Dong Ba tributary */}
            <path
              d="M 575 304 C 585 262, 608 215, 632 162"
              fill="none"
              stroke="#C4D8E8"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Con Hen islet */}
            <ellipse
              cx="695"
              cy="244"
              rx="42"
              ry="18"
              transform="rotate(-18 695 244)"
              fill="#E5E9DF"
              stroke="#99AD9B"
              strokeWidth="1.2"
            />

            {/* Bridges across Perfume River */}
            <g stroke="#78716C" strokeWidth="2.5">
              {/* Cau Da Vien */}
              <line x1="392" y1="296" x2="386" y2="338" />
              {/* Cau Phu Xuan */}
              <line x1="485" y1="305" x2="485" y2="344" />
              {/* Cau Truong Tien */}
              <line x1="560" y1="292" x2="572" y2="332" stroke="#1E3A5F" strokeWidth="3" />
            </g>
            <text x="582" y="330" className="fill-[#1E3A5F] text-[10px] font-medium">
              Cầu Trường Tiền
            </text>

            {/* Geographic Labels */}
            <text
              x="305"
              y="290"
              transform="rotate(-8 305 290)"
              className="fill-[#365D7D] text-[12px] italic font-serif"
            >
              Sông Hương
            </text>
            <text x="165" y="130" className="fill-stone-500 text-[11px] tracking-wide">
              BỜ BẮC · KIM LONG — HƯƠNG LONG
            </text>
            <text x="455" y="455" className="fill-stone-500 text-[11px] tracking-wide">
              BỜ NAM · TRUNG TÂM THÀNH PHỐ
            </text>
            <text x="155" y="515" className="fill-stone-500 text-[11px] tracking-wide">
              ĐỒI THỦY XUÂN &amp; LĂNG TẨM
            </text>
            <text x="770" y="96" className="fill-stone-500 text-[11px] tracking-wide">
              HẠ LƯU · PHÚ MẬU
            </text>

            {/* Itinerary Route Polyline */}
            {itineraryPlaces.length > 1 && (
              <polyline
                points={routePoints}
                fill="none"
                stroke="#1E3A5F"
                strokeWidth="2.4"
                strokeDasharray="6 5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.75"
              />
            )}

            {/* Place Pins */}
            {places.map((place) => {
              const itineraryOrder = itineraryIds.indexOf(place.id);
              const isInItinerary = itineraryOrder >= 0;
              const isFocused = activePreview?.id === place.id;
              const pinColor = CATEGORY_MARKER_COLORS[place.category];

              return (
                <g
                  key={place.id}
                  transform={`translate(${place.coordinates.x}, ${place.coordinates.y})`}
                  onClick={() => handlePinClick(place)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${place.name} (${place.category})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePinClick(place);
                    }
                  }}
                >
                  {isFocused && (
                    <circle
                      r="20"
                      fill={pinColor}
                      fillOpacity="0.16"
                      stroke={pinColor}
                      strokeWidth="1.5"
                    />
                  )}

                  <circle
                    r={isFocused ? 12 : 10}
                    fill={isInItinerary ? '#1E3A5F' : '#FFFFFF'}
                    stroke={pinColor}
                    strokeWidth="2.5"
                  />

                  {isInItinerary ? (
                    <text
                      y="3.5"
                      textAnchor="middle"
                      className="fill-white text-[10px] font-bold tabular-nums"
                    >
                      {itineraryOrder + 1}
                    </text>
                  ) : (
                    <circle r="3.5" fill={pinColor} />
                  )}

                  <g transform="translate(0, 22)">
                    <rect
                      x="-68"
                      y="-9"
                      width="136"
                      height="18"
                      rx="4"
                      fill="#FAF8F4"
                      fillOpacity="0.92"
                      stroke={isFocused ? '#1E3A5F' : '#D6D3CD'}
                      strokeWidth="0.9"
                    />
                    <text
                      y="3"
                      textAnchor="middle"
                      className={`text-[10px] font-medium ${
                        isFocused ? 'fill-[#1E3A5F]' : 'fill-stone-800'
                      }`}
                    >
                      {place.name.length > 22
                        ? `${place.name.slice(0, 20)}…`
                        : place.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {activePreview && (
        <div className="flex flex-col gap-3 border-t border-stone-200 bg-[#FAF8F4] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
              <span className="font-medium text-[#9A5B13]">{activePreview.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {formatDurationVi(activePreview.durationMinutes)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePreview.area}</span>
            </div>
            <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#1C1917] truncate">
              {activePreview.name}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-stone-600 line-clamp-1">
              {activePreview.shortDescription}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectPlace(activePreview)}
              className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-stone-800 hover:border-stone-400 hover:bg-stone-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Xem chi tiết
            </button>
            <button
              type="button"
              onClick={() => onToggleItinerary(activePreview.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                itineraryIds.includes(activePreview.id)
                  ? 'bg-[#1E3A5F]/10 text-[#1E3A5F] hover:bg-[#1E3A5F]/15'
                  : 'bg-[#1E3A5F] text-white hover:bg-[#162C49]'
              }`}
            >
              {itineraryIds.includes(activePreview.id) ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Đã có trong lộ trình</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Thêm lộ trình</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
