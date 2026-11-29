import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { QuoteOfTheDay } from "../../components/QuoteOfTheDay";
import { useTheme } from "../../theme";
import { useAppState } from "../_layout";

export default function HomeScreen() {
  const { theme } = useTheme();
  const {
    currentQuote,
    nextQuote,
    toggleFavorite,
    isFavorite,
    showDailyBadge,
  } = useAppState();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={[styles.heading, { color: theme.text }]}>
          My First React Native App
        </Text>
        {showDailyBadge && (
          <Text style={[styles.subheading, { color: theme.textSecondary }]}>
            Your daily dose of inspiration
          </Text>
        )}
      </View>

      <QuoteOfTheDay
        quote={currentQuote}
        isFavorite={isFavorite(currentQuote.id)}
        onToggleFavorite={toggleFavorite}
        onNewQuote={nextQuote}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 18,
  },
  header: {
    gap: 4,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
  },
  subheading: {
    fontSize: 15,
  },
});