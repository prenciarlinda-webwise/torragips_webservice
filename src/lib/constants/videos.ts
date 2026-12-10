// YouTube Shorts from https://www.youtube.com/@PunimeGipsi-TorraGips
// To add a video: append an entry here. Newest first. Every title must be unique (they
// become VideoObject names) and describe what the video shows. Always set `seconds`.
export type ShortVideo = {
  id: string;
  category: 'gips' | 'lyerje';
  titleSq: string;
  titleEn: string;
  uploadDate: string; // YYYY-MM-DD
  seconds?: number;
};

export const SHORT_VIDEOS: ShortVideo[] = [
  { id: 'eJW6xO0sFOk', category: 'gips', titleSq: 'Punime Gipsi Hap pas Hapi', titleEn: 'Gypsum Works Step by Step', uploadDate: '2026-10-04', seconds: 35 },
  { id: 'yrAUUZAMqNA', category: 'lyerje', titleSq: 'Lyerje Ambientesh Profesionale', titleEn: 'Professional Room Painting', uploadDate: '2026-10-02', seconds: 20 },
  { id: 'YDWExvGYw0w', category: 'gips', titleSq: 'Punime Profesionale Gipsi', titleEn: 'Professional Gypsum Works', uploadDate: '2026-09-28', seconds: 16 },
  { id: '36cj64GHKyk', category: 'gips', titleSq: 'Fillimi i Punimeve të Gipsit në Objekt', titleEn: 'Starting Gypsum Works on Site', uploadDate: '2026-09-25', seconds: 21 },
  { id: 'adnsafMcpKE', category: 'gips', titleSq: 'Shërbime Gipsi Profesionale', titleEn: 'Professional Gypsum Services', uploadDate: '2026-09-23', seconds: 41 },
  { id: 'MkKDntZ0cEE', category: 'lyerje', titleSq: 'Lyerje e Brendshme dhe e Jashtme', titleEn: 'Interior and Exterior Painting', uploadDate: '2026-09-21', seconds: 22 },
  { id: 'UguGEWglGkI', category: 'gips', titleSq: 'Punime Gipsi në Kantier', titleEn: 'Gypsum Works on the Job Site', uploadDate: '2026-09-19', seconds: 32 },
  { id: 'SbipHOvyWNg', category: 'gips', titleSq: 'Instalim dhe Dekorim Tavanesh Gipsi', titleEn: 'Gypsum Ceiling Installation and Decoration', uploadDate: '2026-09-14', seconds: 81 },
  { id: 'FUrqkhifxCs', category: 'gips', titleSq: 'Ekipi i Torra Gips në Terren', titleEn: 'The Torra Gips Team in the Field', uploadDate: '2026-09-11', seconds: 53 },
  { id: 'IGPeAgdsEpE', category: 'gips', titleSq: 'Ndërtim Strukturash Gipsi', titleEn: 'Building Gypsum Structures', uploadDate: '2026-09-07', seconds: 21 },
  { id: 'AVsuwYpIdBg', category: 'gips', titleSq: 'Punime Gipsi nga Struktura te Sipërfaqja Finale', titleEn: 'Gypsum Works from Frame to Finished Surface', uploadDate: '2026-09-04', seconds: 16 },
  { id: '7VgrclnLjY8', category: 'lyerje', titleSq: 'Lyerje e Brendshme Profesionale', titleEn: 'Professional Interior Painting', uploadDate: '2026-09-02', seconds: 28 },
];

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@PunimeGipsi-TorraGips';
