import { useState } from 'react';
import { Landmark } from 'lucide-react';
import { HuePlace, IllustrationMotif } from '../types/heritage';

interface PlaceArtworkProps {
  place: HuePlace;
  className?: string;
}

function MotifArtwork({ motif }: { motif: IllustrationMotif }) {
  switch (motif) {
    case 'khai_dinh':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#ECE9E2] via-[#E2DDD3] to-[#D4CEC2] p-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 240"
            className="h-full w-full max-h-52 text-[#1E3A5F]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="30" y="195" width="260" height="8" fill="#1E3A5F" fillOpacity="0.18" />
            <rect x="52" y="175" width="216" height="8" fill="#1E3A5F" fillOpacity="0.22" />
            <rect x="74" y="155" width="172" height="8" fill="#1E3A5F" fillOpacity="0.28" />
            <path d="M96 155V86L160 44L224 86V155H96Z" stroke="currentColor" strokeWidth="1.5" fill="#FAF8F4" fillOpacity="0.7" />
            <path d="M126 155V106C126 95 141 86 160 86C179 86 194 95 194 106V155" stroke="#9A5B13" strokeWidth="1.5" />
            <circle cx="160" cy="68" r="10" stroke="#9A5B13" strokeWidth="1.5" />
            <path d="M60 54L80 54M240 54L260 54M160 22V34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
            <rect x="108" y="102" width="10" height="40" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
            <rect x="202" y="102" width="10" height="40" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          </svg>
          <span className="absolute bottom-3 left-4 font-serif italic text-xs text-stone-600">
            Ứng Lăng · Nghệ thuật khảm sành sứ
          </span>
        </div>
      );
    case 'com_hen':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#F1EFE7] via-[#E6EAE4] to-[#D8E1DA] p-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 240"
            className="h-full w-full max-h-52 text-[#1E3A5F]"
            fill="none"
            aria-hidden="true"
          >
            <ellipse cx="160" cy="176" rx="88" ry="14" fill="#1E3A5F" fillOpacity="0.1" />
            <path d="M84 114C84 156 116 176 160 176C204 176 236 156 236 114H84Z" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="160" cy="114" rx="76" ry="16" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="142" cy="112" r="9" fill="#9A5B13" fillOpacity="0.25" stroke="#9A5B13" strokeWidth="1.2" />
            <circle cx="168" cy="118" r="7" fill="#0F766E" fillOpacity="0.28" stroke="#0F766E" strokeWidth="1.2" />
            <circle cx="188" cy="110" r="6" fill="#9A5B13" fillOpacity="0.25" stroke="#9A5B13" strokeWidth="1.2" />
            <path d="M210 66L255 112M222 58L264 102" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <path d="M126 78C122 68 130 60 126 50M160 72C156 62 164 54 160 44M190 78C186 68 194 60 190 50" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <span className="absolute bottom-3 left-4 font-serif italic text-xs text-stone-600">
            Cồn Hến · Hương vị bãi bồi sông Hương
          </span>
        </div>
      );
    case 'che_hem':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#F5EFE6] via-[#EFE5D8] to-[#E6D6C3] p-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 240"
            className="h-full w-full max-h-52 text-[#78350F]"
            fill="none"
            aria-hidden="true"
          >
            <path d="M98 86H172L162 174H108L98 86Z" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.5" />
            <path d="M102 114H168" stroke="#9A5B13" strokeWidth="1.4" strokeDasharray="3 3" />
            <path d="M104 136C124 128 146 144 166 136" stroke="#78350F" strokeWidth="1.5" />
            <circle cx="215" cy="146" r="34" fill="#FAF8F4" stroke="#1E3A5F" strokeWidth="1.5" />
            <ellipse cx="215" cy="138" rx="22" ry="7" fill="#1E3A5F" fillOpacity="0.14" stroke="#1E3A5F" strokeWidth="1.2" />
            <circle cx="210" cy="137" r="3" fill="#9A5B13" />
            <circle cx="221" cy="139" r="3" fill="#9A5B13" />
            <path d="M126 52L144 128" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="absolute bottom-3 left-4 font-serif italic text-xs text-stone-600">
            Phố nhỏ Bờ Nam · Chè cung đình &amp; Cà phê muối
          </span>
        </div>
      );
    case 'thanh_tien':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#F7F1EB] via-[#F0E4DC] to-[#E8D5CB] p-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 240"
            className="h-full w-full max-h-52 text-[#9A3412]"
            fill="none"
            aria-hidden="true"
          >
            <path d="M160 138V198" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
            <path d="M160 138C144 102 146 66 160 44C174 66 176 102 160 138Z" fill="#FAF8F4" stroke="currentColor" strokeWidth="1.5" />
            <path d="M160 138C124 122 104 92 104 64C128 76 148 102 160 138Z" fill="#FAF8F4" fillOpacity="0.85" stroke="currentColor" strokeWidth="1.5" />
            <path d="M160 138C196 122 216 92 216 64C192 76 172 102 160 138Z" fill="#FAF8F4" fillOpacity="0.85" stroke="currentColor" strokeWidth="1.5" />
            <path d="M160 138C112 138 78 118 68 92C98 94 134 112 160 138Z" fill="#9A3412" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.4" />
            <path d="M160 138C208 138 242 118 252 92C222 94 186 112 160 138Z" fill="#9A3412" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="160" cy="76" r="4" fill="#B45309" />
          </svg>
          <span className="absolute bottom-3 left-4 font-serif italic text-xs text-stone-600">
            Thanh Tiên · Hoa sen giấy ngũ sắc 300 năm
          </span>
        </div>
      );
    case 'dong_ba':
    default:
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#EAF0F5] via-[#E2EAF0] to-[#D4E0EA] p-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 240"
            className="h-full w-full max-h-52 text-[#1E3A5F]"
            fill="none"
            aria-hidden="true"
          >
            <path d="M24 158H296" stroke="currentColor" strokeWidth="2" />
            <path d="M40 158C56 116 88 116 104 158" stroke="currentColor" strokeWidth="1.6" />
            <path d="M104 158C120 116 152 116 168 158" stroke="currentColor" strokeWidth="1.6" />
            <path d="M168 158C184 116 216 116 232 158" stroke="currentColor" strokeWidth="1.6" />
            <path d="M232 158C248 116 276 116 292 158" stroke="currentColor" strokeWidth="1.6" />
            <path d="M24 176C72 170 112 182 160 176C208 170 248 182 296 176" stroke="#1E3A5F" strokeOpacity="0.4" strokeWidth="1.3" />
            <path d="M46 190C94 185 134 195 182 190C230 185 262 194 290 190" stroke="#1E3A5F" strokeOpacity="0.25" strokeWidth="1.2" />
          </svg>
          <span className="absolute bottom-3 left-4 font-serif italic text-xs text-stone-600">
            Sông Hương · Nhịp cầu Trường Tiền &amp; Chợ Đông Ba
          </span>
        </div>
      );
  }
}

export function PlaceArtwork({ place, className = '' }: PlaceArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (place.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
        <img
          src={place.imageUrl}
          alt={place.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (place.illustrationMotif) {
    return (
      <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
        <MotifArtwork motif={place.illustrationMotif} />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-[#F2EFE8] to-[#E4DFD4] p-6 text-center text-[#1E3A5F] ${className}`}
    >
      <Landmark className="h-8 w-8 opacity-60" strokeWidth={1.5} />
      <span className="font-serif text-sm font-medium text-stone-700">{place.name}</span>
    </div>
  );
}
