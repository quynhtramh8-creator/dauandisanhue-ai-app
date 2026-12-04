import { ArrowDownRight, Map } from 'lucide-react';

interface HeroSectionProps {
  totalPlaces: number;
  onExploreGrid: () => void;
  onExploreMap: () => void;
}

export function HeroSection({
  totalPlaces,
  onExploreGrid,
  onExploreMap,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-stone-200/80 bg-[#FAF8F4]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6 py-1">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#9A5B13]">
                Cố đô Huế · Di sản, Ẩm thực &amp; Làng nghề
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#1C1917] sm:text-4xl lg:text-[2.85rem] text-balance">
                Hành trình qua miền ký ức Kinh kỳ bên dòng Hương Giang
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600">
                Khám phá chọn lọc những cung điện triều Nguyễn, chùa cổ trầm mặc, làng nghề trăm năm và các món ngon tinh tế đất Thần Kinh. Chọn điểm đến yêu thích để tự sắp xếp lịch trình tham quan riêng của bạn.
              </p>
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreGrid}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#162C49] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <span>Khám phá điểm đến</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreMap}
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] cursor-pointer"
                >
                  <Map className="h-4 w-4 text-[#1E3A5F]" />
                  <span>Mở bản đồ Huế</span>
                </button>
              </div>

              <div className="mt-7 border-t border-stone-200 pt-4 text-xs sm:text-sm text-stone-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="tabular-nums font-medium text-stone-800">
                  {totalPlaces} điểm đến chọn lọc
                </span>
                <span aria-hidden="true" className="text-stone-400">·</span>
                <span>4 nhóm di sản</span>
                <span aria-hidden="true" className="text-stone-400">·</span>
                <span>Tính tổng thời gian &amp; chia sẻ lộ trình nhanh</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 overflow-hidden rounded-xl border border-stone-200 bg-white">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] w-full overflow-hidden">
                <img
                  src="/src/assets/images/hue_hero_citadel_1796351686676.jpg"
                  alt="Ngọ Môn Đại Nội Huế soi bóng xuống hồ sen buổi sớm"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
            <figcaption className="mt-2 font-serif text-xs italic text-stone-500">
              Ảnh 01 — Ngọ Môn và hào nước sen trước Hoàng Thành Huế trong nắng sớm.
            </figcaption>
          </div>
        </div>
      </div>
    </section>
  );
}
