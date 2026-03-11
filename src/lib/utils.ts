import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const AGRICULTURE_TERMS = [
  {
    term: "Crop",
    definition: "A plant that is grown on a large scale commercially, especially a cereal, fruit, or vegetable."
  },
  {
    term: "Irrigation",
    definition: "The supply of water to land or crops to help growth, typically by means of channels."
  },
  {
    term: "Germination",
    definition: "The process by which a plant grows from a seed."
  },
  {
    term: "NDVI",
    definition: "Normalized Difference Vegetation Index - a graphical indicator that can be used to analyze remote sensing measurements and assess whether the target being observed contains live green vegetation or not."
  },
  {
    term: "NPK",
    definition: "Nitrogen (N), Phosphorus (P), and Potassium (K) - the three primary nutrients in commercial fertilizers."
  },
  {
    term: "Salinity",
    definition: "The concentration of dissolved salts in water or soil."
  },
  {
    term: "Yield",
    definition: "The amount of agricultural product produced per unit of land area."
  },
  {
    term: "Climate Resilience",
    definition: "The ability of an agricultural system to anticipate, prepare for, and respond to hazardous events, trends, or disturbances related to climate."
  }
];
