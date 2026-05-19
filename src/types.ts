export type EventType = 'wedding' | 'birthday' | 'haldi' | 'mehendi' | 'corporate' | null;

export interface EventTheme {
  type: EventType;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    foreground: string;
  };
  tagline: string;
}

export const THEMES: Record<string, EventTheme> = {
  wedding: {
    type: 'wedding',
    name: 'Weddings',
    tagline: 'The Sacred Vow. Cinematic, regal, and deeply personal in a sea of scarlet and gold.',
    colors: {
      primary: '#D4AF37', // Gold
      secondary: '#FF0000', // Bright Red
      accent: '#8B0000', // Dark Red
      bg: '#FFF5F5', // Reddish Ivory
      foreground: '#5E1914'
    }
  },
  birthday: {
    type: 'birthday',
    name: 'Birthdays',
    tagline: 'Electric horizons. An exhilarating explosion of neon pastels and sky blue energy.',
    colors: {
      primary: '#FF00FF', // Magenta
      secondary: '#00FFFF', // Cyan
      accent: '#FFD700', // Gold
      bg: '#F0FFFF', // Azure Mist
      foreground: '#003366'
    }
  },
  haldi: {
    type: 'haldi',
    name: 'Haldi',
    tagline: 'Sunlight through marigolds. A joyful chaos of turmeric yellow.',
    colors: {
      primary: '#FFD700', // Turmeric
      secondary: '#FF8C00', // Dark Orange
      accent: '#8B4513', // Saddle Brown
      bg: '#FFFDE7', // Bright Haldi
      foreground: '#4A3728'
    }
  },
  mehendi: {
    type: 'mehendi',
    name: 'Mehendi',
    tagline: 'Pista green silks and jasmine strings. Intricate patterns of love.',
    colors: {
      primary: '#228B22', // Forest Green
      secondary: '#A1BBA1', // Pista
      accent: '#004225', // British Racing Green
      bg: '#F0FFF0', // Honeydew
      foreground: '#004225'
    }
  },
  corporate: {
    type: 'corporate',
    name: 'Corporate',
    tagline: 'Professional warmth, champagne gold, and elevated motion.',
    colors: {
      primary: '#D4AF37', // Metallic Gold
      secondary: '#C0C0C0', // Silver
      accent: '#1A1A1A', // Jet Black
      bg: '#FAFAFA', // Snow
      foreground: '#1A1A1A'
    }
  }
};
