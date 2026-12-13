import { useEffect, useState } from 'react';
import Grainient from '@/components/Grainient';
import Silk from '@/components/Silk';

export const BackgroundVideo = () => {
  // null until the theme is known: SSR and first render stay empty (no
  // hydration mismatch) and only one WebGL background is ever created.
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(query.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  if (isDark === null) return null;

  if (!isDark) {
    return (
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <Grainient
          colors={['#8fd2ff', '#d49cff', '#57ffca']}
          grainAmount={0.04}
          interactive={false}
          clickSwirl={false}
        />
      </div>
    );
  }

  // Silk takes a single base color, so the 3-color palette is laid over it with
  // `mix-blend-mode: color`: Silk gives the folds (luminance), the gradient the hue.
  return (
    <div className="pointer-events-none absolute inset-0 z-0 isolate opacity-30">
      <Silk
        color="#ca5349"
        sheenColor="#b09335"
        speed={2}
        noiseIntensity={1.5}
        mouseInteraction={false}
        clickRipple={false}
      />
      <div
        className="absolute inset-0 mix-blend-color"
        style={{
          background: 'linear-gradient(120deg, #b09335, #ca5349 50%, #340000)',
        }}
      />
    </div>
  );
};
