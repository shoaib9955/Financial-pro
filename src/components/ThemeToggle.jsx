import { useFinance } from '../hooks/useFinance';
import { Button } from './Button';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useFinance();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleDarkMode}
      className="p-2"
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </Button>
  );
}
