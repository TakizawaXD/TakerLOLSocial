import React from "react";
import { View, StyleSheet, Pressable, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useAuth } from "@/context/AuthContext";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { signOut } = useAuth();
  const { theme } = useTheme();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await signOut();
            navigation.reset({
              index: 0,
              routes: [{ name: "Auth" }],
            });
          },
        },
      ]
    );
  };

  const SettingItem = ({ icon, title, onPress, danger = false }: any) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.item,
        { opacity: pressed ? 0.7 : 1, borderBottomColor: theme.border },
      ]}
    >
      <View style={styles.itemLeft}>
        <Feather
          name={icon}
          size={22}
          color={danger ? theme.danger : theme.textSecondary}
        />
        <ThemedText style={[styles.itemText, { color: danger ? theme.danger : theme.text }]}>
          {title}
        </ThemedText>
      </View>
      <Feather name="chevron-right" size={20} color={theme.textSecondary} />
    </Pressable>
  );

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScreenScrollView>
        <View style={styles.section}>
          <ThemedText style={[styles.sectionHeader, { color: theme.textSecondary }]}>
            ACCOUNT
          </ThemedText>
          <SettingItem
            icon="user"
            title="Edit Profile"
            onPress={() => navigation.navigate("EditProfile")}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionHeader, { color: theme.textSecondary }]}>
            ACTIONS
          </ThemedText>
          <SettingItem
            icon="log-out"
            title="Logout"
            onPress={handleLogout}
            danger
          />
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.version, { color: theme.textSecondary }]}>
            TakerLOL v1.0.0
          </ThemedText>
        </View>
      </ScreenScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  itemText: {
    fontSize: 16,
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing["5xl"],
    marginBottom: Spacing.xl,
  },
  version: {
    fontSize: 12,
  },
});
