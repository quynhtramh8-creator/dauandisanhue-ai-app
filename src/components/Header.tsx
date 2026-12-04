import { FilterCategory } from '../data/huePlaces';

interface HeaderProps {
  itineraryCount: number;
  onSelectCategoryNav: (category: FilterCategory) => void;
  onOpenMap: () => void;
  onFocusItinerary: () => void;
}

export function Header({
  itineraryCount,
  onSelectCategoryNav,
  onOpenMap,
  onFocusItinerary,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#1E3A5F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
        >
          Khám Phá Di Sản Huế
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#kham-pha"
            onClick={() => onSelectCategoryNav('Tất cả')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A5F] hover:underline underline-offset-4"
          >
            Khám phá
          </a>
          <a
            href="#kham-pha"
            onClick={onOpenMap}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A5F] hover:underline underline-offset-4"
          >
            Bản đồ Huế
          </a>
          <a
            href="#kham-pha"
            onClick={() => onSelectCategoryNav('Ẩm thực')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A5F] hover:underline underline-offset-4"
          >
            Ẩm thực
          </a>
          <a
            href="#kham-pha"
            onClick={() => onSelectCategoryNav('Làng nghề')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1E3A5F] hover:underline underline-offset-4"
          >
            Làng nghề
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onFocusItinerary}
            className="inline-flex items-center justify-center rounded-lg bg-[#1E3A5F] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#162C49] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="tabular-nums">Lộ trình ({itineraryCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
