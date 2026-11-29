import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Quote } from "../services/quoteService";
import { useTheme } from "../theme";

interface QuoteOfTheDayProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: (quote: Quote) => void;
  onNewQuote: () => void;
}

export const QuoteOfTheDay: React.FC<QuoteOfTheDayProps> = ({
  quote,
  isFavorite,
  onToggleFavorite,
  onNewQuote,
}) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[styles.badge, { backgroundColor: theme.surfaceAlt }]}
        >
          <Text style={[styles.badgeText, { color: theme.primary }]}>
            {quote.category}
          </Text>
        </View>
        <Pressable
          onPress={() => onToggleFavorite(quote)}
          style={[
            styles.favButton,
            {
              backgroundColor: isFavorite ? theme.accent : theme.surfaceAlt,
            },
          ]}
        >
          <Text
            style={[
              styles.favText,
              { color: isFavorite ? "#FFFFFF" : theme.text },
            ]}
          >
            {isFavorite ? "★ Saved" : "☆ Favorite"}
          </Text>
        </Pressable>
      </View>

      <Text style={[styles.quoteText, { color: theme.text }]}>
        “{quote.text}”
      </Text>
      <Text style={[styles.authorText, { color: theme.textSecondary }]}>
        — {quote.author}
      </Text>

      <Pressable
        onPress={onNewQuote}
        style={[styles.nextButton, { backgroundColor: theme.primary }]}
      >
        <Text style={styles.nextButtonText}>Next Quote</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  favButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  favText: {
    fontSize: 13,
    fontWeight: "600",
  },
  quoteText: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600",
  },
  authorText: {
    fontSize: 15,
    fontStyle: "italic",
  },
  nextButton: {
    marginTop: 4,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});