import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { DECKS, getLanguageByCode } from "@/lib/data";
import { router } from "expo-router";
import { useAppState } from "@/lib/app-state";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function FlashcardsScreen() {
  const { learnedWords } = useAppState();
  const colors = useColors();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5 pt-2 pb-2">
          <Text className="text-foreground text-3xl font-bold">Карточки</Text>
          <Text className="text-muted text-sm mt-1">
            Запоминайте слова в игровой форме
          </Text>
        </View>

        {/* Stats */}
        <View className="mx-5 my-4 bg-surface border border-border rounded-2xl p-4 flex-row items-center">
          <View
            className="w-12 h-12 rounded-2xl items-center justify-center mr-3"
            style={{ backgroundColor: colors.accent }}
          >
            <IconSymbol name="trophy.fill" size={22} color="#ffffff" />
          </View>
          <View className="flex-1">
            <Text className="text-foreground font-semibold text-base">
              Выучено слов: {learnedWords.length}
            </Text>
            <Text className="text-muted text-xs mt-0.5">
              Регулярная практика — ключ к успеху
            </Text>
          </View>
        </View>

        {/* Decks */}
        <View className="px-5">
          <Text className="text-foreground text-lg font-bold mb-3">Колоды</Text>
          {DECKS.map((deck) => {
            const lang = getLanguageByCode(deck.languageCode);
            const learnedInDeck = deck.cards.filter((c) =>
              learnedWords.includes(c.id),
            ).length;
            const pct = (learnedInDeck / deck.cards.length) * 100;
            return (
              <Pressable
                key={deck.id}
                onPress={() => router.push(`/deck/${deck.id}` as never)}
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
              >
                <View className="bg-surface rounded-2xl p-4 mb-3 border border-border">
                  <View className="flex-row items-center mb-2">
                    <Text className="text-2xl mr-2">{lang?.flag}</Text>
                    <View className="flex-1">
                      <Text className="text-foreground font-semibold text-base">
                        {deck.title}
                      </Text>
                      <Text className="text-muted text-xs">
                        {deck.cards.length} карточек · {lang?.name}
                      </Text>
                    </View>
                    <IconSymbol name="chevron.right" size={20} color={colors.muted} />
                  </View>
                  <Text className="text-muted text-xs mb-3" numberOfLines={2}>
                    {deck.description}
                  </Text>
                  <View className="h-1.5 bg-background rounded-full overflow-hidden">
                    <View
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: colors.success,
                      }}
                    />
                  </View>
                  <Text className="text-muted text-xs mt-1.5">
                    Прогресс: {learnedInDeck} / {deck.cards.length}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
