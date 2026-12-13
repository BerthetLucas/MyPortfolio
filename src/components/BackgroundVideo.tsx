import { useEffect, useState } from 'react';
import Silk from '@/components/Silk';

// Silk only takes one base color, so the 3-color palette is laid over it with
// `mix-blend-mode: color`: Silk gives the folds (luminance), the gradient the hue.
const themes = {
  light: {
    wrapper: 'opacity-70',
    color: '#bfc4cc',
    sheenColor: '#ffffff',
    gradient: 'linear-gradient(120deg, #8fd2ff, #d49cff 50%, #57ffca)',
  },
  dark: {
    wrapper: 'opacity-30',
    color: '#ca5349',
    sheenColor: '#b09335',
    gradient: 'linear-gradient(120deg, #b09335, #ca5349 50%, #340000)',
  },
};

export const BackgroundVideo = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(query.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  const theme = isDark ? themes.dark : themes.light;

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 isolate ${theme.wrapper}`}
    >
      <Silk
        color={theme.color}
        sheenColor={theme.sheenColor}
        lightMode={!isDark}
        speed={2}
        noiseIntensity={isDark ? 1.5 : 0.5}
        mouseInteraction={false}
        clickRipple={false}
      />
      <div
        className="absolute inset-0 mix-blend-color"
        style={{ background: theme.gradient }}
      />
    </div>
  );
};
