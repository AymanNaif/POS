import { useEffect } from 'react';

type HotkeyCallback = (event: KeyboardEvent) => void;

interface HotkeyMap {
  [key: string]: HotkeyCallback;
}

export const useHotkeys = (hotkeys: HotkeyMap) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger if typing in an input unless it's an escape key or something specific
      const target = event.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

      if (isInput && event.key !== 'Escape') {
        return;
      }

      const key = event.key.toLowerCase();

      if (hotkeys[key]) {
        event.preventDefault();
        hotkeys[key](event);
      }

      // Handle special keys like F1
      if (event.key === 'F1' && hotkeys['f1']) {
        event.preventDefault();
        hotkeys['f1'](event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hotkeys]);
};
