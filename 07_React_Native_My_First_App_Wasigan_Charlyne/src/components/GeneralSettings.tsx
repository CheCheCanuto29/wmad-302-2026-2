import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { useTheme } from "../theme";

interface GeneralSettingsProps {
  showDailyBadge: boolean;
  onToggleDailyBadge: (value: boolean) => void;
}

export const GeneralSettings: React.FC<GeneralSettingsProps> = ({
  showDailyBadge,
  onToggleDailyBadge,
}) => {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.labelGroup}>
          <Text style={[styles.title, { color: theme.text }]}>Dark Mode</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Switch between light and dark appearance
          </Text>
        </View>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: theme.border, true: theme.primary }}
        />
      </View>

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <View style={styles.row}>
        <View style={styles.labelGroup}>
          <Text style={[styles.title, { color: theme.text }]}>
            Daily Highlights
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Show daily quote prompt on the home screen
          </Text>
        </View>
        <Switch
          value={showDailyBadge}
          onValueChange={onToggleDailyBadge}
          trackColor={{ false: theme.border, true: theme.primary }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
    gap: 12,
  },
  labelGroup: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  subtitle: {
    fontSize: 13,
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
});