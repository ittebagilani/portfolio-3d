// Placeholder photos (picsum.photos serves Unsplash photos). Replace `src`
// with your own shots in /public/photos and update the captions.
export type Photo = { src: string; caption: string; ratio: "portrait" | "landscape" | "square" };

const sizes = { portrait: [900, 1200], landscape: [1200, 850], square: [1000, 1000] } as const;
const ph = (seed: string, ratio: Photo["ratio"]) =>
  `https://picsum.photos/seed/${seed}/${sizes[ratio][0]}/${sizes[ratio][1]}`;

const list: [string, Photo["ratio"], string][] = [
  ["city-dusk", "portrait", "Toronto, dusk"],
  ["lake-fog", "landscape", "Lake Ontario"],
  ["street-1", "portrait", "Queen St W"],
  ["concrete", "square", "Hamilton"],
  ["leaves", "portrait", "Autumn, Dundas"],
  ["night-train", "landscape", "Last train"],
  ["window", "portrait", "Studio window"],
  ["market", "square", "Kensington"],
  ["coast", "portrait", "Coastline"],
  ["rooftop", "landscape", "Rooftops"],
  ["snow", "portrait", "First snow"],
  ["neon", "square", "After hours"],
];

export const photos: Photo[] = list.map(([seed, ratio, caption]) => ({
  src: ph(seed, ratio),
  caption,
  ratio,
}));
