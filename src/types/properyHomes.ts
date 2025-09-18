// types/properyHomes.ts
export interface PropertyHomes {
  id: string;
  name: string;
  location: string;
  rate: string;
  beds: number;
  baths: number;
  area: number;
  description: string;
  longDescription: string;       // <-- opcional
  propertyDetails: string;       // <-- opcional
  ownerName: string;
  images: { src: string }[];
}



interface PropertyImage {
  src: string;
}
