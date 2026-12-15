// Shared types used across the app
export interface Cafe {
  id: string;
  name: string;
  address: string;
  rating: number;
  avatarColor?: string;
}

export type AppColors = {
  bg: string;
  card: string;
  cardLiked: string;
  cardLikedBorder: string;
  ink: string;
  muted: string;
  mute: string;
  brand: string;
  accent: string;
  pillBg: string;
  star: string;
  starBg: string;
  border: string;
};

export type AppSpace = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
};

export type AppRadius = {
  sm: number;
  md: number;
  card: number;
  pill: number;
};