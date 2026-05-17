import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLocalSearchParams, router } from "expo-router";
import { getArticleById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const article = getArticleById(id || "");

  if (!article) {
    return (
      <ScreenContainer className="items-center justify-center px-5">
        <Text className="text-foreground">Статья не найдена</Text>
        <View className="mt-4 w-40">
          <Button title="Назад" onPress={() => router.back()} variant="secondary" />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View className="flex-row items-center justify-between px-3 py-2">
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <View className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center">
            <IconSymbol name="chevron.left" size={22} color={colors.foreground} />
          </View>
        </Pressable>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View
          className="self-start px-2.5 py-0.5 rounded-full mb-3"
          style={{ backgroundColor: colors.accent + "20" }}
        >
          <Text className="text-xs font-semibold" style={{ color: colors.accent }}>
            {article.category}
          </Text>
        </View>

        <Text className="text-foreground text-3xl font-bold mb-2">
          {article.title}
        </Text>

        <View className="flex-row items-center mb-5">
          <IconSymbol name="clock.fill" size={12} color={colors.muted} />
          <Text className="text-muted text-xs ml-1.5">
            {article.readingMinutes} мин чтения
          </Text>
        </View>

        <Text
          className="text-foreground text-base leading-7"
          style={{ color: colors.foreground }}
        >
          {article.content}
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}
