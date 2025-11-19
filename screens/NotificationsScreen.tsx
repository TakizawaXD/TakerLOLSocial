import React, { useState, useEffect } from "react";
import { FlatList, View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NotificationItem } from "@/components/NotificationItem";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { Notification } from "@/types";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function NotificationsScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    if (!user) return;
    const notifs = await dataService.getNotifications(user.id);
    setNotifications(notifs);
  };

  const handleNotificationPress = async (notification: Notification) => {
    if (notification.type === "follow") {
      navigation.navigate("UserProfile", { userId: notification.fromUserId });
    } else if (notification.postId) {
      navigation.navigate("PostDetail", { postId: notification.postId });
    }
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
        No notifications yet
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={{ flex: 1 }}>
      <FlatList
        data={notifications}
        renderItem={({ item }) => (
          <NotificationItem
            notification={item}
            onPress={() => handleNotificationPress(item)}
          />
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmpty}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    padding: Spacing["3xl"],
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
