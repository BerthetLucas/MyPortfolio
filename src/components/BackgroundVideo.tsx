import { useEffect, useState } from 'react';
import Grainient from '@/components/Grainient';

const themes = {
  light: {
    wrapper: 'opacity-70',
    colors: ['#8fd2ff', '#d49cff', '#57ffca'],
    grainAmount: 0.04,
  },
  dark: {
    wrapper: 'opacity-30',
    colors: ['#b09335', '#ca5349', '#340000'],
    grainAmount: 0.08,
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
      className={`pointer-events-none absolute inset-0 z-0 ${theme.wrapper}`}
    >
      <Grainient
        colors={theme.colors}
        grainAmount={theme.grainAmount}
        interactive={false}
        clickSwirl={false}
      />
    </div>
  );
};
