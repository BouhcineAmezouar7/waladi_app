export const journeyCoordinates = [
  { x: 13, y: 61 },
  { x: 48, y: 36 },
  { x: 85, y: 48 },
] as const;

export type TransportStep = {
  title: string;
  time: string;
  headline: string;
  caption: string;
  message: string;
  detail: string;
};
