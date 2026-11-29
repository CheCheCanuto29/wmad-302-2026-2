import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { GeneralSettings } from "../../components/GeneralSettings";
import { useTheme } from "../../theme";
import { useAppState } from "../_layout";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const { showDailyBadge, setShowDailyBadge } = useAppState();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.heading, { color: theme.text }]}>Settings</Text>
      <GeneralSettings
        showDailyBadge={showDailyBadge}
        onToggleDailyBadge={setShowDailyBadge}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
  },
});