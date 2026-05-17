import { ScrollView, Text, View, Pressable, Switch, Alert, Platform } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAppState } from "@/lib/app-state";
import { COURSES, getCourseById, getLanguageByCode, getTeacherById } from "@/lib/data";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { router } from "expo-router";
import { useTheme } from "@/lib/theme-provider";
import { resetAll } from "@/lib/storage";

export default function ProfileScreen() {
  const { user, learnedWords, progress, bookings, removeBooking, refresh } = useAppState();
  const colors = useColors();
  const { colorScheme, setColorScheme } = useTheme();

  const totalLessons = progress.reduce((sum, p) => sum + p.completedLessonIds.length, 0);
  const enrolledCourses = COURSES.filter((c) =>
    progress.some((p) => p.courseId === c.id && p.completedLessonIds.length > 0),
  );

  const handleResetData = () => {
    if (Platform.OS === "web") {
      const ok = window.confirm("Удалить все данные приложения?");
      if (ok) resetAll().then(() => refresh());
      return;
    }
    Alert.alert(
      "Сбросить данные",
      "Это удалит весь прогресс и настройки. Продолжить?",
      [
        { text: "Отмена", style: "cancel" },
        {
          text: "Удалить",
          style: "destructive",
          onPress: async () => {
            await resetAll();
            await refresh();
            router.replace("/onboarding" as never);
          },
        },
      ],
    );
  };

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-2 pb-4">
          <Text className="text-foreground text-3xl font-bold">Профиль</Text>
        </View>

        {/* User card */}
        <View className="mx-5 mb-5 bg-surface border border-border rounded-3xl p-5 items-center">
          <View
            className="w-20 h-20 rounded-full items-center justify-center mb-3"
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-white text-3xl font-bold">
              {user?.name?.charAt(0).toUpperCase() ?? "С"}
            </Text>
          </View>
          <Text className="text-foreground text-xl font-bold">
            {user?.name || "Студент"}
          </Text>
          <Text className="text-muted text-sm mt-1">
            Изучает: {getLanguageByCode(user?.preferredLanguage || "en")?.name}
          </Text>
        </View>

        {/* Stats grid */}
        <View className="flex-row mx-5 mb-6 gap-3">
          <View className="flex-1 bg-surface border border-border rounded-2xl p-4">
            <Text className="text-3xl font-bold text-foreground">{totalLessons}</Text>
            <Text className="text-muted text-xs">Уроков</Text>
          </View>
          <View className="flex-1 bg-surface border border-border rounded-2xl p-4">
            <Text className="text-3xl font-bold text-foreground">{learnedWords.length}</Text>
            <Text className="text-muted text-xs">Слов</Text>
          </View>
          <View className="flex-1 bg-surface border border-border rounded-2xl p-4">
            <Text className="text-3xl font-bold text-foreground">{bookings.length}</Text>
            <Text className="text-muted text-xs">Записей</Text>
          </View>
        </View>

        {/* My bookings */}
        {bookings.length > 0 ? (
          <View className="mb-5">
            <Text className="text-foreground text-lg font-bold mb-3 px-5">Мои записи</Text>
            {bookings.map((b) => {
              const course = getCourseById(b.courseId);
              const teacher = getTeacherById(b.teacherId);
              return (
                <View key={b.id} className="mx-5 mb-2 bg-surface border border-border rounded-2xl p-4">
                  <View className="flex-row items-start">
                    <View className="flex-1">
                      <Text className="text-foreground font-semibold" numberOfLines={1}>
                        {course?.title}
                      </Text>
                      <Text className="text-muted text-xs mt-0.5">
                        {teacher?.name}
                      </Text>
                      <View className="flex-row items-center mt-2">
                        <IconSymbol name="calendar" size={14} color={colors.primary} />
                        <Text className="text-foreground text-xs ml-1.5 font-medium">
                          {new Date(b.date).toLocaleDateString("ru-RU", {
                            day: "numeric",
                            month: "long",
                          })}
                        </Text>
                        <IconSymbol name="clock.fill" size={14} color={colors.primary} style={{ marginLeft: 12 }} />
                        <Text className="text-foreground text-xs ml-1.5 font-medium">
                          {b.time}
                        </Text>
                      </View>
                      <View className="mt-2">
                        <View
                          className="px-2 py-0.5 rounded-full self-start"
                          style={{ backgroundColor: colors.primary + "20" }}
                        >
                          <Text className="text-xs font-semibold" style={{ color: colors.primary }}>
                            {b.format === "online" ? "🖥️ Онлайн" : "🏫 Офлайн"}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <Pressable
                      onPress={() => removeBooking(b.id)}
                      hitSlop={10}
                      style={({ pressed }) => (pressed ? { opacity: 0.6 } : null)}
                    >
                      <IconSymbol name="trash.fill" size={18} color={colors.error} />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        ) : null}

        {/* Enrolled */}
        {enrolledCourses.length > 0 ? (
          <View className="mb-5">
            <Text className="text-foreground text-lg font-bold mb-3 px-5">Мои курсы</Text>
            {enrolledCourses.map((c) => {
              const lessonsTotal = c.lessons.length;
              const completed = progress.find((p) => p.courseId === c.id)?.completedLessonIds.length ?? 0;
              const pct = (completed / lessonsTotal) * 100;
              return (
                <Pressable
                  key={c.id}
                  onPress={() => router.push(`/course/${c.id}` as never)}
                  style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
                >
                  <View className="mx-5 mb-2 bg-surface border border-border rounded-2xl p-4">
                    <Text className="text-foreground font-semibold" numberOfLines={1}>
                      {c.emoji} {c.title}
                    </Text>
                    <View className="h-1.5 bg-background rounded-full overflow-hidden mt-2">
                      <View
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: colors.success }}
                      />
                    </View>
                    <Text className="text-muted text-xs mt-1.5">
                      {completed} / {lessonsTotal} уроков
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {/* Settings */}
        <View className="mb-5">
          <Text className="text-foreground text-lg font-bold mb-3 px-5">Настройки</Text>

          <View className="mx-5 bg-surface border border-border rounded-2xl overflow-hidden">
            <View className="p-4 flex-row items-center justify-between border-b border-border">
              <View className="flex-row items-center flex-1">
                <IconSymbol
                  name={colorScheme === "dark" ? "moon.fill" : "sun.max.fill"}
                  size={20}
                  color={colors.primary}
                />
                <Text className="text-foreground ml-3 font-medium">Тёмная тема</Text>
              </View>
              <Switch
                value={colorScheme === "dark"}
                onValueChange={(v) => setColorScheme(v ? "dark" : "light")}
                trackColor={{ true: colors.primary, false: colors.border }}
              />
            </View>

            <Pressable
              onPress={() => router.push("/resources" as never)}
              style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
            >
              <View className="p-4 flex-row items-center border-b border-border">
                <IconSymbol name="doc.text.fill" size={20} color={colors.primary} />
                <Text className="text-foreground ml-3 font-medium flex-1">
                  Ресурсы для переводчиков
                </Text>
                <IconSymbol name="chevron.right" size={18} color={colors.muted} />
              </View>
            </Pressable>

            <Pressable
              onPress={handleResetData}
              style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
            >
              <View className="p-4 flex-row items-center">
                <IconSymbol name="trash.fill" size={20} color={colors.error} />
                <Text className="ml-3 font-medium flex-1" style={{ color: colors.error }}>
                  Сбросить все данные
                </Text>
              </View>
            </Pressable>
          </View>
        </View>

        {/* About */}
        <View className="mx-5 bg-surface border border-border rounded-2xl p-4">
          <Text className="text-foreground font-semibold mb-2">О школе</Text>
          <Text className="text-muted text-xs leading-5">
            LinguaBridge — современная переводческая школа, где каждый студент находит свой путь к
            мастерству перевода. Преподаватели-практики, гибкий формат обучения и поддержка
            на каждом шаге.
          </Text>
          <View className="flex-row mt-3">
            <IconSymbol name="pin.fill" size={14} color={colors.muted} />
            <Text className="text-muted text-xs ml-1.5">Москва · Онлайн по всему миру</Text>
          </View>
        </View>

        <Text className="text-muted text-xs text-center mt-4">
          LinguaBridge v1.0.0 · Дипломный проект
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}
