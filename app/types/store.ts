import type { User } from './entities';

export type ConfigStore = {
  favoriteDonationsCenterIds: number[];
  toggleFavoriteDonationsCenter: (id: number) => void;
  removeFavoriteDonationsCenter: (id: number) => void;
};

export type AuthStore = {
  user?: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
};
