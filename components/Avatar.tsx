import React from "react";
import { Image, View, StyleSheet } from "react-native";
import { BorderRadius } from "@/constants/theme";

interface AvatarProps {
  avatar: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const AVATAR_SIZES = {
  sm: 32,
  md: 40,
  lg: 80,
  xl: 120,
};

export function Avatar({ avatar, size = "md" }: AvatarProps) {
  const avatarSize = AVATAR_SIZES[size];
  
  const getAvatarSource = () => {
    const avatarMap: Record<string, any> = {
      "1": require("@/assets/avatars/avatar-1.png"),
      "2": require("@/assets/avatars/avatar-2.png"),
      "3": require("@/assets/avatars/avatar-3.png"),
      "4": require("@/assets/avatars/avatar-4.png"),
      "5": require("@/assets/avatars/avatar-5.png"),
      "6": require("@/assets/avatars/avatar-6.png"),
      "7": require("@/assets/avatars/avatar-7.png"),
      "8": require("@/assets/avatars/avatar-8.png"),
    };
    return avatarMap[avatar] || avatarMap["1"];
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: BorderRadius.full,
        },
      ]}
    >
      <Image
        source={getAvatarSource()}
        style={{
          width: avatarSize,
          height: avatarSize,
          borderRadius: BorderRadius.full,
        }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
});
