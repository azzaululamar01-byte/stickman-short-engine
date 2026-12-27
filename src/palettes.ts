import {PaletteName} from './types';

export type Palette = {
  bg: string;
  bgAccent: string;
  ink: string;
  muted: string;
  badgeBg: string;
  badgeText: string;
  highlight: string;
  dotColor: string;
  isDark: boolean;
};

export const PALETTES: Record<PaletteName, Palette> = {
  cream: {
    bg: '#FAF6EE',
    bgAccent: '#EFE6D5',
    ink: '#18181B',
    muted: '#6B7280',
    badgeBg: '#18181B',
    badgeText: '#FEF08A',
    highlight: '#FACC15',
    dotColor: 'rgba(24,24,27,0.06)',
    isDark: false,
  },
  yellow: {
    bg: '#FEF08A',
    bgAccent: '#FDE047',
    ink: '#18181B',
    muted: '#4B5563',
    badgeBg: '#18181B',
    badgeText: '#FFFFFF',
    highlight: '#EF4444',
    dotColor: 'rgba(24,24,27,0.07)',
    isDark: false,
  },
  dark: {
    bg: '#141417',
    bgAccent: '#23232A',
    ink: '#F8FAFC',
    muted: '#94A3B8',
    badgeBg: '#FACC15',
    badgeText: '#111827',
    highlight: '#FACC15',
    dotColor: 'rgba(255,255,255,0.06)',
    isDark: true,
  },
  blue: {
    bg: '#DBEAFE',
    bgAccent: '#BFDBFE',
    ink: '#0F172A',
    muted: '#475569',
    badgeBg: '#0F172A',
    badgeText: '#BAE6FD',
    highlight: '#F59E0B',
    dotColor: 'rgba(15,23,42,0.06)',
    isDark: false,
  },
  red: {
    bg: '#FEE2E2',
    bgAccent: '#FECACA',
    ink: '#1F1214',
    muted: '#7F1D1D',
    badgeBg: '#B91C1C',
    badgeText: '#FFFFFF',
    highlight: '#FACC15',
    dotColor: 'rgba(127,29,29,0.07)',
    isDark: false,
  },
  mint: {
    bg: '#DCFCE7',
    bgAccent: '#BBF7D0',
    ink: '#14261C',
    muted: '#3F6212',
    badgeBg: '#14532D',
    badgeText: '#DCFCE7',
    highlight: '#F59E0B',
    dotColor: 'rgba(20,83,45,0.06)',
    isDark: false,
  },
};
