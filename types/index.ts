export interface PenisSize {
  country: string;
  averageLength: number; // in cm
  flag?: string; // emoji or flag code
}

export interface ComparisonItem {
  name: string;
  length: number; // in cm
  type: 'animal' | 'object';
  image: string; // path to SVG or PNG
}

export interface UserPenisSize {
  length: number;
  unit: 'cm' | 'inches';
}

export interface Measurement {
  cm: number;
  inches: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
  }[];
}

export interface CountryPenisSize {
  country: string;
  length_cm: number;
  length_in: number;
  note: string;
  flag_emoji: string;
  country_code?: string;
}

export interface AnimalPenisSize {
  animal: string;
  penis_length_cm: number;
  penis_length_in: number;
  note: string;
  emoji_code: string;
  emoji: string;
}

export interface ObjectSize {
  object: string;
  length_cm: number;
  length_in: number;
  note: string;
  emoji_code: string;
  emoji: string;
  image_source: string;
}

export interface PenisAverage {
  region: string;
  penis_length_cm: number;
  penis_length_in: number;
  note: string;
}
