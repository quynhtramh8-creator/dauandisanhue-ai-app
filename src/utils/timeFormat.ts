import { HuePlace } from '../types/heritage';

export function formatDurationVi(minutes: number): string {
  if (minutes <= 0) return '0 phút';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} phút`;
  if (mins === 0) return `${hours} giờ`;
  return `${hours} giờ ${mins} phút`;
}

export function parseTimeToMinutes(timeStr: string): number {
  const [hStr, mStr] = timeStr.split(':');
  const h = Number.parseInt(hStr ?? '8', 10);
  const m = Number.parseInt(mStr ?? '0', 10);
  if (Number.isNaN(h) || Number.isNaN(m)) return 8 * 60;
  return h * 60 + m;
}

export function formatMinutesToClock(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function buildItinerarySummaryText(
  places: HuePlace[],
  startTime: string
): string {
  const totalMinutes = places.reduce((acc, item) => acc + item.durationMinutes, 0);
  let cursorMinutes = parseTimeToMinutes(startTime);

  const lines: string[] = [
    'HÀNH TRÌNH KHÁM PHÁ CỐ ĐÔ HUẾ — Khám Phá Di Sản Huế',
    `Khởi hành dự kiến: ${startTime} | Tổng thời lượng tham quan: ${formatDurationVi(totalMinutes)} (${places.length} điểm đến)`,
    '--------------------------------------------------',
  ];

  places.forEach((place, index) => {
    const slotStart = formatMinutesToClock(cursorMinutes);
    const slotEnd = formatMinutesToClock(cursorMinutes + place.durationMinutes);
    cursorMinutes += place.durationMinutes;

    lines.push(
      `${index + 1}. ${place.name} [${place.category}]`,
      `   • Khung giờ gợi ý: ${slotStart} – ${slotEnd} (${formatDurationVi(place.durationMinutes)})`,
      `   • Khu vực: ${place.area} (${place.addressHint})`,
      `   • Nên thử: ${place.mustTry[0]}`
    );
  });

  lines.push(
    '--------------------------------------------------',
    'Lưu ý: Tổng thời gian chưa bao gồm thời gian di chuyển giữa các điểm (khoảng 10–20 phút/chặng tại Huế).'
  );

  return lines.join('\n');
}
