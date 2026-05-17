import { Pressable, Text, View, ActivityIndicator, Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { cn } from "@/lib/utils";
import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = true,
  icon,
  className,
}: ButtonProps) {
  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    onPress?.();
  };

  const sizeStyles: Record<Size, string> = {
    sm: "px-4 py-2 rounded-full",
    md: "px-6 py-3.5 rounded-full",
    lg: "px-8 py-4 rounded-full",
  };

  const textSize: Record<Size, string> = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      style={({ pressed }) => [
        pressed && !isDisabled ? { transform: [{ scale: 0.97 }], opacity: 0.92 } : null,
        isDisabled ? { opacity: 0.5 } : null,
      ]}
    >
      <View
        className={cn(
          "items-center justify-center flex-row",
          sizeStyles[size],
          variant === "primary" && "bg-primary",
          variant === "secondary" && "bg-surface",
          variant === "ghost" && "bg-transparent",
          variant === "outline" && "bg-transparent border border-primary",
          fullWidth ? "w-full" : "self-start",
          className,
        )}
      >
        {loading ? (
          <ActivityIndicator color={variant === "primary" ? "#ffffff" : "#2563EB"} size="small" />
        ) : (
          <>
            {icon ? <View className="mr-2">{icon}</View> : null}
            <Text
              className={cn(
                "font-semibold",
                textSize[size],
                variant === "primary" && "text-white",
                variant === "secondary" && "text-foreground",
                variant === "ghost" && "text-primary",
                variant === "outline" && "text-primary",
              )}
            >
              {title}
            </Text>
          </>
        )}
      </View>
    </Pressable>
  );
}
