import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Image, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { useAuth } from "@/context/AuthContext";
import { dataService } from "@/services/dataService";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

const MAX_CHARS = 500;

export default function CreatePostScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const [content, setContent] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Pressable onPress={() => navigation.goBack()}>
          <ThemedText style={{ color: theme.text }}>Cancel</ThemedText>
        </Pressable>
      ),
      headerRight: () => (
        <Pressable
          onPress={handlePost}
          disabled={!content.trim() || isPosting}
        >
          <ThemedText
            style={{
              color: content.trim() && !isPosting ? theme.primary : theme.textSecondary,
              fontWeight: "600",
            }}
          >
            Post
          </ThemedText>
        </Pressable>
      ),
    });
  }, [navigation, content, isPosting]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if (!content.trim() || !user) return;

    setIsPosting(true);
    try {
      await dataService.createPost({
        userId: user.id,
        username: user.username,
        userAvatar: user.avatar,
        content: content.trim(),
        imageUri: imageUri || undefined,
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Failed to create post");
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScreenKeyboardAwareScrollView>
        <View style={styles.container}>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="What's on your mind?"
            placeholderTextColor={theme.textSecondary}
            multiline
            value={content}
            onChangeText={setContent}
            maxLength={MAX_CHARS}
            autoFocus
          />

          {imageUri ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: imageUri }} style={styles.image} />
              <Pressable
                style={styles.removeButton}
                onPress={() => setImageUri(null)}
              >
                <Feather name="x" size={20} color="#FFFFFF" />
              </Pressable>
            </View>
          ) : null}

          <View style={styles.footer}>
            <Pressable onPress={pickImage} style={styles.imageButton}>
              <Feather name="image" size={24} color={theme.primary} />
            </Pressable>

            <ThemedText style={[styles.charCount, { color: theme.textSecondary }]}>
              {content.length}/{MAX_CHARS}
            </ThemedText>
          </View>
        </View>
      </ScreenKeyboardAwareScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
  input: {
    fontSize: 18,
    minHeight: 120,
    textAlignVertical: "top",
  },
  imageContainer: {
    marginTop: Spacing.lg,
    position: "relative",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: BorderRadius.xs,
  },
  removeButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: BorderRadius.full,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.xl,
  },
  imageButton: {
    padding: Spacing.sm,
  },
  charCount: {
    fontSize: 14,
  },
});
