// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<string, ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 */
const MAPPING = {
  "house.fill": "home",
  "book.fill": "menu-book",
  "square.stack.fill": "style",
  "person.fill": "person",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "chevron.left": "chevron-left",
  "chevron.down": "expand-more",
  "checkmark": "check",
  "checkmark.circle.fill": "check-circle",
  "xmark": "close",
  "star.fill": "star",
  "calendar": "calendar-today",
  "clock.fill": "schedule",
  "play.fill": "play-arrow",
  "graduationcap.fill": "school",
  "globe": "language",
  "bell.fill": "notifications",
  "gearshape.fill": "settings",
  "moon.fill": "dark-mode",
  "sun.max.fill": "light-mode",
  "trash.fill": "delete",
  "plus": "add",
  "arrow.right": "arrow-forward",
  "magnifyingglass": "search",
  "flame.fill": "local-fire-department",
  "trophy.fill": "emoji-events",
  "doc.text.fill": "article",
  "person.2.fill": "groups",
  "video.fill": "videocam",
  "pin.fill": "place",
} as IconMapping;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name as string]} style={style} />;
}
