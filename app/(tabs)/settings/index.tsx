import AppCard from "@/components/app-card";
import * as storage from "@/lib/storage";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

const Settings = () => {
  const [notifications, setNontification] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  // add new state for dark mode toggle
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load notification setting from storage on component mount
  useEffect(() => {
    const loadNotifications = async () => {
      // Try to load saved value from storage if it exists - save will hold a boolean value of either true or false
      const saved = await storage.get<boolean>(
        storage.STORAGE_KEYS.NOTIFICATIONS,
      );
      if (saved !== null) {
        setNontification(saved);
      }

      // load dark mode setting from storage on component mount
      const savedDarkMode = await storage.get<boolean>(
        storage.STORAGE_KEYS.THEME,
      );
      if (savedDarkMode !== null) {
        setIsDarkMode(savedDarkMode);
      }

      setIsLoading(false);
    };
    // call the saync function to load notification
    loadNotifications();
  }, []);

  // save notification prefrence when toggled
  const handleToggle = async (value: boolean) => {
    setNontification(value);
    await storage.set(storage.STORAGE_KEYS.NOTIFICATIONS, value);
  };

  // save dark mode prefrence when toggled
  const handleDarkModeToggle = async (value: boolean) => {
    setIsDarkMode(value);
    await storage.set(storage.STORAGE_KEYS.THEME, value);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Setting</Text>
      <AppCard
        title="Notifications"
        subtitle="Enable app notifications"
        right={<Switch value={notifications} onValueChange={handleToggle} />}
      />

      {/* New card for dark mode toggle */}
      <AppCard
        title="Dark Mode"
        subtitle="Enable dark mode theme"
        right={
          <Switch value={isDarkMode} onValueChange={handleDarkModeToggle} />
        }
      />

      {/* Bonus: storage verification helper */}
      <Text style={styles.storageDebug}>
        Dark Mode stored: {isDarkMode.toString()}
      </Text>

      <Pressable onPress={() => router.push("/(tabs)/settings/profile")}>
        <AppCard
          title="Account"
          subtitle="Update Profile settings"
          right={
            <Ionicons
              name="chevron-forward"
              size={24}
              color={theme.colors.primary}
            />
          }
        />
      </Pressable>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.screen,
    backgroundColor: theme.colors.bg,
  },
  h1: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 12,
    color: theme.colors.text,
  },
  storageDebug: {
    fontSize: 12,
    marginTop: -8,
    marginBottom: 16,
    marginLeft: 16,
    color: "#888",
    opacity: 0.7,
  },
});
