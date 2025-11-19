import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Avatar } from "@/components/Avatar";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { useAuth } from "@/context/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function EditProfileScreen() {
  const navigation = useNavigation<any>();
  const { user, updateProfile } = useAuth();
  const { theme } = useTheme();
  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || "1");

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Pressable onPress={() => navigation.goBack()}>
          <ThemedText style={{ color: theme.text }}>Cancel</ThemedText>
        </Pressable>
      ),
      headerRight: () => (
        <Pressable onPress={handleSave}>
          <ThemedText style={{ color: theme.primary, fontWeight: "600" }}>
            Save
          </ThemedText>
        </Pressable>
      ),
    });
  }, [navigation, username, bio, selectedAvatar]);

  const handleSave = async () => {
    if (!username.trim()) {
      Alert.alert("Error", "Username cannot be empty");
      return;
    }

    await updateProfile({
      username: username.trim(),
      bio: bio.trim(),
      avatar: selectedAvatar,
    });

    navigation.goBack();
  };

  const avatars = ["1", "2", "3", "4", "5", "6", "7", "8"];

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScreenKeyboardAwareScrollView>
        <View style={styles.container}>
          <ThemedText style={styles.label}>Avatar</ThemedText>
          <View style={styles.avatarGrid}>
            {avatars.map((avatar) => (
              <Pressable
                key={avatar}
                onPress={() => setSelectedAvatar(avatar)}
                style={[
                  styles.avatarOption,
                  {
                    borderColor: selectedAvatar === avatar ? theme.primary : theme.border,
                    borderWidth: selectedAvatar === avatar ? 3 : 1,
                  },
                ]}
              >
                <Avatar avatar={avatar} size="lg" />
              </Pressable>
            ))}
          </View>

          <ThemedText style={styles.label}>Username</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                color: theme.text,
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
            placeholder="Enter username"
            placeholderTextColor={theme.textSecondary}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <ThemedText style={styles.label}>Bio</ThemedText>
          <TextInput
            style={[
              styles.input,
              styles.bioInput,
              {
                color: theme.text,
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
            placeholder="Tell us about yourself"
            placeholderTextColor={theme.textSecondary}
            value={bio}
            onChangeText={setBio}
            multiline
            maxLength={150}
          />
          <ThemedText style={[styles.charCount, { color: theme.textSecondary }]}>
            {bio.length}/150
          </ThemedText>
        </View>
      </ScreenKeyboardAwareScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  avatarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  avatarOption: {
    borderRadius: BorderRadius.full,
    padding: 4,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
  },
  bioInput: {
    height: 100,
    paddingTop: Spacing.md,
    textAlignVertical: "top",
  },
  charCount: {
    fontSize: 12,
    textAlign: "right",
    marginTop: Spacing.sm,
  },
});
