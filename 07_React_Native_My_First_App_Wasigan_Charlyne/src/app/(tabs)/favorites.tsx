import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../theme";
import { useAppState } from "../_layout";

export default function FavoritesScreen() {
  const { theme } = useTheme();
  const { favorites, toggleFavorite } = useAppState();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              No favorite quotes yet
            </Text>
            <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
              Tap “Favorite” on any quote from the Home tab to save it here.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.quoteText, { color: theme.text }]}>
              “{item.text}”
            </Text>
            <View style={styles.itemFooter}>
              <Text style={[styles.authorText, { color: theme.textSecondary }]}>
                — {item.author}
              </Text>
              <Pressable onPress={() => toggleFavorite(item)}>
                <Text style={[styles.removeText, { color: theme.accent }]}>
                  Remove
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 20,
    gap: 12,
    flexGrow: 1,
  },
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 80,
    gap: 6,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptySub: {
    fontSize: 14,
    textAlign: "center",
  },
  itemCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  quoteText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
  },
  itemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  authorText: {
    fontSize: 13,
    fontStyle: "italic",
  },
  removeText: {
    fontSize: 13,
    fontWeight: "600",
  },
});