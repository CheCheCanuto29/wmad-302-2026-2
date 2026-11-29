import { Stack } from "expo-router";
import React, { createContext, useContext, useState } from "react";
import { Quote, quoteService } from "../services/quoteService";
import { ThemeProvider, useTheme } from "../theme";

interface AppStateContextValue {
  currentQuote: Quote;
  nextQuote: () => void;
  favorites: Quote[];
  toggleFavorite: (quote: Quote) => void;
  isFavorite: (id: string) => boolean;
  showDailyBadge: boolean;
  setShowDailyBadge: (val: boolean) => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(
  undefined
);

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
};

const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentQuote, setCurrentQuote] = useState<Quote>(() =>
    quoteService.getQuoteOfTheDay()
  );
  const [favorites, setFavorites] = useState<Quote[]>([]);
  const [showDailyBadge, setShowDailyBadge] = useState<boolean>(true);

  const nextQuote = () => {
    setCurrentQuote((prev) => quoteService.getRandomQuote(prev.id));
  };

  const toggleFavorite = (quote: Quote) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === quote.id);
      if (exists) {
        return prev.filter((item) => item.id !== quote.id);
      }
      return [quote, ...prev];
    });
  };

  const isFavorite = (id: string) => favorites.some((item) => item.id === id);

  return (
    <AppStateContext.Provider
      value={{
        currentQuote,
        nextQuote,
        favorites,
        toggleFavorite,
        isFavorite,
        showDailyBadge,
        setShowDailyBadge,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

const RootNavigator: React.FC = () => {
  const { theme } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.surface },
        headerTintColor: theme.text,
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppStateProvider>
        <RootNavigator />
      </AppStateProvider>
    </ThemeProvider>
  );
}