'use client';

import { useEffect } from 'react';

interface UseKeyboardNavigationProps {
  currentSection: number;
  totalSections: number;
  onNavigate: (section: number) => void;
  isEnabled?: boolean;
}

export const useKeyboardNavigation = ({
  currentSection,
  totalSections,
  onNavigate,
  isEnabled = true
}: UseKeyboardNavigationProps) => {
  useEffect(() => {
    if (!isEnabled) return;

    const handleKeyPress = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowRight':
        case ' ': // Spacebar
          event.preventDefault();
          if (currentSection < totalSections - 1) {
            onNavigate(currentSection + 1);
          }
          break;
        case 'ArrowLeft':
          event.preventDefault();
          if (currentSection > 0) {
            onNavigate(currentSection - 1);
          }
          break;
        case 'Home':
          event.preventDefault();
          onNavigate(0);
          break;
        case 'End':
          event.preventDefault();
          onNavigate(totalSections - 1);
          break;
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
          event.preventDefault();
          const sectionNumber = parseInt(event.key) - 1;
          if (sectionNumber >= 0 && sectionNumber < totalSections) {
            onNavigate(sectionNumber);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSection, totalSections, onNavigate, isEnabled]);
};
