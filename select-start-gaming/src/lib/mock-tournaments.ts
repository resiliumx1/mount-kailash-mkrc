export type Tournament = {
  id: string;
  title: string;
  game: string;
  format: string;
  date: string;
  time: string;
  location: string;
  prizeUsd: number;
  spotsTotal: number;
  spotsRegistered: number;
  status: 'open' | 'full' | 'upcoming' | 'ended';
  deadline: string;
  image: string;
  imageAlt: string;
  placementPrizes: { place: number; amountUsd: number }[];
};

export const currentTournament: Tournament = {
  id: 'cod-2026',
  title: 'Caribbean Call of Duty Championship',
  game: 'Call of Duty: Modern Warfare III',
  format: '4v4 Team Battle',
  date: 'March 15-16, 2026',
  time: '6:00 PM - 10:00 PM AST',
  location: 'Select Start Gaming Arena, Antigua',
  prizeUsd: 1000,
  spotsTotal: 32,
  spotsRegistered: 18,
  status: 'open',
  deadline: 'March 10, 2026',
  image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=600&fit=crop',
  imageAlt: 'Call of Duty Championship',
  placementPrizes: [
    { place: 1, amountUsd: 600 },
    { place: 2, amountUsd: 250 },
    { place: 3, amountUsd: 150 },
  ],
};

export const upcomingTournaments: Tournament[] = [
  { ...currentTournament },
  {
    id: 'fifa-apr',
    title: 'FIFA 24 1v1 Tournament',
    game: 'EA Sports FC 24',
    format: '1v1',
    date: 'April 5, 2026',
    time: '4:00 PM AST',
    location: 'Select Start Gaming Arena, Antigua',
    prizeUsd: 500,
    spotsTotal: 16,
    spotsRegistered: 0,
    status: 'upcoming',
    deadline: 'April 1, 2026',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
    imageAlt: 'FIFA tournament',
    placementPrizes: [
      { place: 1, amountUsd: 300 },
      { place: 2, amountUsd: 150 },
      { place: 3, amountUsd: 50 },
    ],
  },
  {
    id: 'fortnite-apr',
    title: 'Fortnite Duo Challenge',
    game: 'Fortnite',
    format: 'Duos',
    date: 'April 20, 2026',
    time: '5:00 PM AST',
    location: 'Select Start Gaming Arena, Antigua',
    prizeUsd: 750,
    spotsTotal: 40,
    spotsRegistered: 0,
    status: 'upcoming',
    deadline: 'April 15, 2026',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
    imageAlt: 'Fortnite tournament',
    placementPrizes: [
      { place: 1, amountUsd: 400 },
      { place: 2, amountUsd: 250 },
      { place: 3, amountUsd: 100 },
    ],
  },
];

export const leaderboardEntries = [
  { rank: 1, name: 'ProGamer_AG', points: 275, wins: 3, games: 'Call of Duty, FIFA, Fortnite' },
  { rank: 2, name: 'Team Vibes', points: 225, wins: 2, games: 'Fortnite, Smash Bros' },
  { rank: 3, name: 'AntigaAce', points: 175, wins: 2, games: 'Call of Duty, FIFA' },
  { rank: 4, name: 'CaribBeast', points: 150, wins: 1, games: 'Call of Duty' },
  { rank: 5, name: 'IslandWarrior', points: 125, wins: 1, games: 'FIFA' },
];

export const pastResults = [
  { id: '1', title: 'Caribbean FIFA Championship', date: 'February 2026', winner: 'AntigaAce', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop' },
  { id: '2', title: 'Fortnite Solo Cup', date: 'January 2026', winner: 'ProGamer_AG', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop' },
];
