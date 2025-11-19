import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet, FlatList } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { UserListItem } from "@/components/UserListItem";
import { FollowButton } from "@/components/FollowButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenFlatList } from "@/components/ScreenFlatList";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { User } from "@/types";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [following, setFollowing] = useState<string[]>([]);

  useEffect(() => {
    loadUsers();
    loadFollowing();
  }, []);

  useEffect(() => {
    if (query) {
      searchUsers();
    } else {
      loadUsers();
    }
  }, [query]);

  const loadUsers = async () => {
    const allUsers = await dataService.getUsers();
    setUsers(allUsers.filter((u) => u.id !== user?.id));
  };

  const loadFollowing = async () => {
    if (!user) return;
    const followingList = await dataService.getFollowing(user.id);
    setFollowing(followingList);
  };

  const searchUsers = async () => {
    const results = await dataService.searchUsers(query);
    setUsers(results.filter((u) => u.id !== user?.id));
  };

  const handleToggleFollow = async (userId: string) => {
    if (!user) return;
    await dataService.toggleFollow(user.id, userId);
    await loadFollowing();
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <View style={[styles.searchContainer, { backgroundColor: theme.backgroundDefault }]}>
        <Feather
          name="search"
          size={20}
          color={theme.textSecondary}
          style={styles.searchIcon}
        />
        <TextInput
          style={[
            styles.searchInput,
            { color: theme.text, backgroundColor: theme.backgroundRoot },
          ]}
          placeholder="Search users..."
          placeholderTextColor={theme.textSecondary}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      
      <FlatList
        data={users}
        renderItem={({ item }) => (
          <UserListItem
            user={item}
            onPress={() => navigation.navigate("UserProfile", { userId: item.id })}
            rightElement={
              <FollowButton
                isFollowing={following.includes(item.id)}
                onPress={() => handleToggleFollow(item.id)}
              />
            }
          />
        )}
        keyExtractor={(item) => item.id}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
  },
  searchIcon: {
    position: "absolute",
    left: Spacing.lg + Spacing.md,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderRadius: BorderRadius.xs,
    paddingLeft: Spacing["3xl"] + Spacing.md,
    paddingRight: Spacing.lg,
    fontSize: 16,
  },
});
