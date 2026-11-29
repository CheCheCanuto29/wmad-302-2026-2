
import {
  Container,
  createTheme,
  CssBaseline,
  ThemeProvider
} from '@mui/material';

import {
  DarkMode,
  LightMode,
  Palette,
  Print,
  Share
} from '@mui/icons-material';

import { useState } from 'react';

import './App.css';
import QuoteOfTheDay from './components/QuoteOfTheDay';
import GeneralSettings from './components/GeneralSettings';

// TODO 13: Dynamic Themes
const theme = (mode = 'light') => createTheme({
  palette: {
    mode: mode
  }
});

function App() {

  // TODO 14: State Management
  const [isDarkMode, setIsDarkMode] = useState(false);

  // TODO 15: Data Actions Mapping
  const actions = [
    {
      icon: isDarkMode ? <LightMode /> : <DarkMode />,
      name: isDarkMode ? 'Light Mode' : 'Dark Mode',
      onClick: () => setIsDarkMode(!isDarkMode)
    },
    {
      icon: <Palette />,
      name: 'Theme',
      onClick: () => setIsDarkMode(!isDarkMode)
    },
    {
      icon: <Print />,
      name: 'Print',
      onClick: () => window.print()
    },
    {
      icon: <Share />,
      name: 'Share',
      onClick: async () => {
        if (navigator.share) {
          await navigator.share({
            title: 'Quote of the Day',
            url: window.location.href
          });
        } else {
          await navigator.clipboard.writeText(
            window.location.href
          );
          alert('Link copied!');
        }
      }
    }
  ];

  // TODO 16: Theme Binding Layout
  return (
    <ThemeProvider
      theme={theme(isDarkMode ? 'dark' : 'light')}
    >
      <CssBaseline />

      <Container
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '95vh',
          width: '100vw'
        }}
      >
        <QuoteOfTheDay />

        <GeneralSettings actions={actions} />

      </Container>
    </ThemeProvider>
  );
}

export default App;
