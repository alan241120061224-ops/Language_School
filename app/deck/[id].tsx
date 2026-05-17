import { Text, View, Pressable, Platform } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLocalSearchParams, router } from "expo-router";
import { getDeckById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useAppState } from "@/lib/app-state";
import { useState } from "react";
import * as Haptics from "expo-haptics";

export default function DeckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { learnCard } = useAppState();
  const deck = getDeckById(id || "");

  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  if (!deck) {
    return (
      <ScreenContainer className="items-center justify-center px-5">
        <Text className="text-foreground">Колода не найдена</Text>
        <View className="mt-4 w-40">
          <Button title="Назад" onPress={() => router.back()} variant="secondary" />
        </View>
      </ScreenContainer>
    );
  }

  const card = deck.cards[index];
  const total = deck.cards.length;

  const handleAnswer = async (knew: boolean) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(
        knew ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium,
      ).catch(() => {});
    }
    if (knew) {
      setCorrect((c) => c + 1);
      await learnCard(card.id);
    }
    if (index + 1 >= total) {
      setDone(true);
    } else {
      setIndex(index + 1);
      setRevealed(false);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setRevealed(false);
    setCorrect(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((correct / total) * 100);
    return (
      <ScreenContainer edges={["top", "left", "right"]} className="px-5">
        <View className="flex-row items-center justify-between py-2">
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <View className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center">
              <IconSymbol name="chevron.left" size={22} color={colors.foreground} />
            </View>
          </Pressable>
          <View className="w-10" />
        </View>

        <View className="flex-1 items-center justify-center">
          <View
            className="w-32 h-32 rounded-full items-center justify-center mb-6"
            style={{ backgroundColor: colors.success + "20" }}
          >
            <Text className="text-6xl">🎉</Text>
          </View>
          <Text className="text-foreground text-3xl font-bold text-center mb-2">
            Отличная работа!
          </Text>
          <Text className="text-muted text-base text-center mb-6">
            Вы правильно ответили на {correct} из {total} карточек
          </Text>
          <View className="bg-surface border border-border rounded-2xl px-8 py-5 mb-6">
            <Text className="text-foreground text-5xl font-bold text-center">{pct}%</Text>
            <Text className="text-muted text-sm mt-1 text-center">точность</Text>
          </View>
          <View className="w-full">
            <Button title="Пройти ещё раз" onPress={handleRestart} />
            <View className="h-3" />
            <Button title="Закрыть" onPress={() => router.back()} variant="secondary" />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  const progressPct = ((index + 1) / total) * 100;

  return (
    <ScreenContainer edges={["top", "left", "right"]} className="px-5">
      <View className="flex-row items-center justify-between py-2">
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <View className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center">
            <IconSymbol name="xmark" size={20} color={colors.foreground} />
          </View>
        </Pressable>
        <Text className="text-foreground font-semibold text-base">{deck.title}</Text>
        <View className="w-10" />
      </View>

      {/* Progress */}
      <View className="mt-2">
        <View className="h-1.5 bg-surface rounded-full overflow-hidden">
          <View
            className="h-full rounded-full"
            style={{ width: `${progressPct}%`, backgroundColor: colors.primary }}
          />
        </View>
        <Text className="text-muted text-xs mt-2 text-center">
          {index + 1} из {total}
        </Text>
      </View>

      {/* Card */}
      <View className="flex-1 items-center justify-center px-2">
        <Pressable
          onPress={() => setRevealed((r) => !r)}
          style={({ pressed }) => (pressed ? { opacity: 0.92 } : null)}
          className="w-full"
        >
          <View
            className="w-full rounded-3xl p-8 items-center justify-center border border-border"
            style={{
              minHeight: 280,
              backgroundColor: revealed ? colors.primary : colors.surface,
            }}
          >
            <Text
              className="text-xs uppercase tracking-widest mb-4 font-semibold"
              style={{
                color: revealed ? "rgba(255,255,255,0.7)" : colors.muted,
              }}
            >
              {revealed ? "Перевод" : "Слово"}
            </Text>
            <Text
              className="text-4xl font-bold text-center mb-3"
              style={{ color: revealed ? "#ffffff" : colors.foreground }}
            >
              {revealed ? card.translation : card.word}
            </Text>
            {revealed ? (
              <Text className="text-white/80 text-sm text-center italic mt-3">
                "{card.example}"
              </Text>
            ) : (
              <Text className="text-muted text-xs mt-2">Нажмите, чтобы увидеть перевод</Text>
            )}
          </View>
        </Pressable>
      </View>

      {/* Action buttons */}
      <View className="pb-4">
        {revealed ? (
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Pressable
                onPress={() => handleAnswer(false)}
                style={({ pressed }) => (pressed ? { opacity: 0.85, transform: [{ scale: 0.97 }] } : null)}
              >
                <View
                  className="rounded-full py-4 items-center"
                  style={{ backgroundColor: colors.error + "20" }}
                >
                  <Text className="font-semibold text-base" style={{ color: colors.error }}>
                    ✗ Не знаю
                  </Text>
                </View>
              </Pressable>
            </View>
            <View className="flex-1">
              <Pressable
                onPress={() => handleAnswer(true)}
                style={({ pressed }) => (pressed ? { opacity: 0.85, transform: [{ scale: 0.97 }] } : null)}
              >
                <View
                  className="rounded-full py-4 items-center"
                  style={{ backgroundColor: colors.success }}
                >
                  <Text className="text-white font-semibold text-base">
                    ✓ Знаю
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>
        ) : (
          <Button title="Показать перевод" onPress={() => setRevealed(true)} />
        )}
      </View>
    </ScreenContainer>
  );
}
