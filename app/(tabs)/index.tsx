import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAppState } from "@/lib/app-state";
import { COURSES, DECKS, getLanguageByCode } from "@/lib/data";
import { router, Redirect } from "expo-router";
import { CourseCard } from "@/components/course-card";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function HomeScreen() {
  const { user, onboardingDone, learnedWords, progress, loading } = useAppState();
  const colors = useColors();

  if (loading) {
    return <ScreenContainer />;
  }

  if (!onboardingDone) {
    return <Redirect href={"/onboarding" as never} />;
  }

  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 6) return "Доброй ночи";
    if (hour < 12) return "Доброе утро";
    if (hour < 18) return "Добрый день";
    return "Добрый вечер";
  })();

  const dailyGoal = user?.learningGoal ?? 10;
  const todayLearned = Math.min(learnedWords.length % (dailyGoal + 1), dailyGoal);
  const goalPct = Math.min((todayLearned / dailyGoal) * 100, 100);

  const totalCompleted = progress.reduce((sum, p) => sum + p.completedLessonIds.length, 0);
  const userLang = user?.preferredLanguage ?? "en";
  const recommended = COURSES.filter((c) => c.languageCode === userLang).slice(0, 4);
  const otherCourses = COURSES.filter((c) => c.languageCode !== userLang).slice(0, 4);
  const dailyDeck = DECKS[0];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-2 pb-4">
          <Text className="text-muted text-sm">{greeting},</Text>
          <Text className="text-foreground text-3xl font-bold mt-0.5">
            {user?.name || "Студент"} 👋
          </Text>
        </View>

        {/* Daily Goal Card */}
        <View className="mx-5 mb-5">
          <View
            className="rounded-3xl p-5"
            style={{ backgroundColor: colors.primary }}
          >
            <View className="flex-row items-center mb-3">
              <IconSymbol name="flame.fill" size={20} color="#FBBF24" />
              <Text className="text-white font-semibold ml-2">Цель дня</Text>
            </View>
            <Text className="text-white text-2xl font-bold mb-1">
              {todayLearned} / {dailyGoal} слов
            </Text>
            <Text className="text-white/80 text-xs mb-3">
              Продолжайте учить, чтобы не сбить серию!
            </Text>
            <View className="h-2 bg-white/20 rounded-full overflow-hidden">
              <View
                className="h-full bg-white rounded-full"
                style={{ width: `${goalPct}%` }}
              />
            </View>
            <Pressable
              onPress={() => router.push(`/deck/${dailyDeck.id}` as never)}
              style={({ pressed }) => (pressed ? { opacity: 0.85 } : null)}
              className="mt-4 bg-white py-2.5 rounded-full items-center"
            >
              <Text className="text-primary font-semibold">Начать тренировку</Text>
            </Pressable>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row mx-5 mb-6 gap-3">
          <View className="flex-1 bg-surface rounded-2xl p-4 border border-border">
            <IconSymbol name="checkmark.circle.fill" size={20} color={colors.success} />
            <Text className="text-foreground text-2xl font-bold mt-1">{totalCompleted}</Text>
            <Text className="text-muted text-xs">Уроков пройдено</Text>
          </View>
          <View className="flex-1 bg-surface rounded-2xl p-4 border border-border">
            <IconSymbol name="trophy.fill" size={20} color={colors.accent} />
            <Text className="text-foreground text-2xl font-bold mt-1">{learnedWords.length}</Text>
            <Text className="text-muted text-xs">Слов выучено</Text>
          </View>
        </View>

        {/* Recommended */}
        {recommended.length > 0 ? (
          <View className="mb-6">
            <View className="flex-row items-center justify-between px-5 mb-3">
              <Text className="text-foreground text-xl font-bold">
                Рекомендуем для вас
              </Text>
              <Text className="text-muted text-sm">
                {getLanguageByCode(userLang)?.flag}
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            >
              {recommended.map((c) => (
                <CourseCard key={c.id} course={c} variant="compact" />
              ))}
            </ScrollView>
          </View>
        ) : null}

        {/* Resources Quick Access */}
        <View className="mx-5 mb-6">
          <Pressable
            onPress={() => router.push("/resources" as never)}
            style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
          >
            <View
              className="rounded-2xl p-4 flex-row items-center"
              style={{ backgroundColor: colors.accent + "20" }}
            >
              <View
                className="w-12 h-12 rounded-2xl items-center justify-center mr-3"
                style={{ backgroundColor: colors.accent }}
              >
                <IconSymbol name="doc.text.fill" size={22} color="#ffffff" />
              </View>
              <View className="flex-1">
                <Text className="text-foreground font-semibold text-base">
                  Ресурсы для переводчика
                </Text>
                <Text className="text-muted text-xs mt-0.5">
                  Статьи об этике, CAT-инструментах, ставках
                </Text>
              </View>
              <IconSymbol name="chevron.right" size={20} color={colors.muted} />
            </View>
          </Pressable>
        </View>

        {/* Other courses */}
        {otherCourses.length > 0 ? (
          <View>
            <View className="flex-row items-center justify-between px-5 mb-3">
              <Text className="text-foreground text-xl font-bold">
                Другие языки
              </Text>
            </View>
            <View className="px-5">
              {otherCourses.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}
