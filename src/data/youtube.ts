// YouTube playlists shown in the Videos section. New videos added to these playlists on YouTube appear automatically.
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@KKCEventsOfficial';

export type Playlist = { id: string; listId: string; tab: string; title: string; teluguTitle: string; description: string };

export const playlists: Playlist[] = [
  {
    id: 'astrology-videos',
    listId: 'PLN104vXk-TI4',
    tab: 'Astrology',
    title: 'Astrology · Planets, Zodiac Signs & Horoscope',
    teluguTitle: 'జ్యోతిష్యం',
    description: 'Prashna stories, planets and remedies explained in Telugu by the KKC astrologer.',
  },
  {
    id: 'karthika-videos',
    listId: 'PLO5VD0XcMqpE',
    tab: 'Karthika Masam',
    title: 'Karthika Masam 2026 · Lingarchana',
    teluguTitle: 'కార్తీక మాసం',
    description: 'Maha Lingarchana, Homams and daily Karthika Masam programmes at KKC.',
  },
];
