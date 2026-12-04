export type HeritageCategory = 'Di tích' | 'Ẩm thực' | 'Làng nghề' | 'Văn hóa';

export type IllustrationMotif =
  | 'khai_dinh'
  | 'com_hen'
  | 'che_hem'
  | 'thanh_tien'
  | 'dong_ba';

export interface HuePlace {
  id: string;
  name: string;
  subtitle: string;
  category: HeritageCategory;
  area: string;
  addressHint: string;
  durationMinutes: number;
  bestTime: string;
  shortDescription: string;
  historicalContext: string;
  featuredStory: string;
  visitingTips: string[];
  mustTry: string[];
  coordinates: {
    x: number;
    y: number;
  };
  imageUrl?: string;
  imageCaption?: string;
  illustrationMotif?: IllustrationMotif;
}

export interface ItineraryPreset {
  id: string;
  title: string;
  description: string;
  startTime: string;
  placeIds: string[];
}
