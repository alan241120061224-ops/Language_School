import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { router } from "expo-router";
import { ARTICLES } from "@/lib/data";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function ResourcesScreen() {
  const colors = useColors();

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View className="flex-row items-center justify-between px-3 py-2">
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <View className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center">
            <IconSymbol name="chevron.left" size={22} color={colors.foreground} />
          </View>
        </Pressable>
        <Text className="text-foreground font-semibold text-base">Ресурсы</Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Text className="text-foreground text-3xl font-bold">
          Для переводчиков
        </Text>
        <Text className="text-muted text-base mt-1 mb-6">
          Полезные статьи, чек-листы и советы профессионалов
        </Text>

        {ARTICLES.map((a) => (
          <Pressable
            key={a.id}
            onPress={() => router.push(`/article/${a.id}` as never)}
            style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
          >
            <View className="bg-surface border border-border rounded-2xl p-4 mb-3">
              <View
                className="self-start px-2.5 py-0.5 rounded-full mb-2"
                style={{ backgroundColor: colors.accent + "20" }}
              >
                <Text className="text-xs font-semibold" style={{ color: colors.accent }}>
                  {a.category}
                </Text>
              </View>
              <Text className="text-foreground font-bold text-lg mb-1">{a.title}</Text>
              <Text className="text-muted text-sm leading-5" numberOfLines={2}>
                {a.excerpt}
              </Text>
              <View className="flex-row items-center mt-3">
                <IconSymbol name="clock.fill" size={12} color={colors.muted} />
                <Text className="text-muted text-xs ml-1.5">
                  {a.readingMinutes} мин чтения
                </Text>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </ScreenContainer>
  );
}
