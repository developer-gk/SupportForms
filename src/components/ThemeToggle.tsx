import { IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';

interface Props {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const ThemeToggle = ({ darkMode, toggleDarkMode }: Props) => {
  return (
    <IconButton color="inherit" onClick={toggleDarkMode}>
      {darkMode ? <Brightness7 /> : <Brightness4 />}
    </IconButton>
  );
};

export default ThemeToggle;
