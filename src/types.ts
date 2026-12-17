export interface Poem {
  id: string;
  titleEn: string;
  titleBn: string;
  date: string;
  contentBn: string;
  contentEn: string;
  theme: string; // e.g., "romance", "nature", "melancholy"
}

export interface Song {
  id: string;
  titleEn: string;
  titleBn: string;
  date: string;
  contentBn: string;
  contentEn: string;
  tempo?: string;
  youtubeUrl?: string; // Optional links to real/mock recordings
}

export interface Feedback {
  id: string;
  name: string;
  email: string;
  message: string;
  rating: number;
  date: string;
}
