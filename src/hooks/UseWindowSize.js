import { useEffect, useState } from 'react';

const getWindowSize = (viewport) => {
  const width = viewport?.innerWidth ?? 0;
  const height = viewport?.innerHeight ?? 0;

  const isWatch = width <= 300;
  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;
  const isLaptop = width > 1024 && width <= 1440;
  const isDesktop = width > 1440 && width <= 1920;
  const isBigScreen = width > 1920;

  return {
    width,
    height,
    isWatch,
    isMobile,
    isTablet,
    isLaptop,
    isDesktop,
    isBigScreen,
    isSmallScreen: isMobile || isTablet,
    devicePixelRatio: viewport?.devicePixelRatio || 1,
  };
};

export default function useWindowSize() {
  const [windowSize, setWindowSize] = useState(() => getWindowSize(null));

  useEffect(() => {
    const handleResize = () => setWindowSize(getWindowSize(window));
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}
