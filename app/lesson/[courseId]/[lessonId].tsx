import { ScrollView, Text, View, Pressable, Platform } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLocalSearchParams, router } from "expo-router";
import { getCourseById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useAppState } from "@/lib/app-state";
import * as Haptics from "expo-haptics";

export default function LessonScreen() {
  const { courseId, lessonId } = useLocalSearchParams<{
    courseId: string;
    lessonId: string;
  }>();
  const colors = useColors();
  const { progress, completeLesson } = useAppState();
  const course = getCourseById(courseId || "");
  const lesson = course?.lessons.find((l) => l.id === lessonId);

  if (!course || !lesson) {
    return (
      <ScreenContainer className="items-center justify-center px-5">
        <Text className="text-foreground">Урок не найден</Text>
        <View className="mt-4 w-40">
          <Button title="Назад" onPress={() => router.back()} variant="secondary" />
        </View>
      </ScreenContainer>
    );
  }

  const isCompleted =
    progress.find((p) => p.courseId === course.id)?.completedLessonIds.includes(lesson.id) ?? false;

  const handleComplete = async () => {
    await completeLesson(course.id, lesson.id);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
    router.back();
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View className="flex-row items-center justify-between px-3 py-2">
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          style={({ pressed }) => (pressed ? { opacity: 0.6 } : null)}
        >
          <View className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center">
            <IconSymbol name="chevron.left" size={22} color={colors.foreground} />
          </View>
        </Pressable>
        <Text className="text-muted text-xs">{course.title}</Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center mb-2">
          <View className="bg-primary/10 px-3 py-1 rounded-full">
            <Text className="text-primary font-semibold text-xs">
              ⏱ {lesson.duration} мин
            </Text>
          </View>
          {isCompleted ? (
            <View
              className="ml-2 px-3 py-1 rounded-full flex-row items-center"
              style={{ backgroundColor: colors.success + "20" }}
            >
              <IconSymbol name="checkmark" size={12} color={colors.success} />
              <Text
                className="font-semibold text-xs ml-1"
                style={{ color: colors.success }}
              >
                Пройден
              </Text>
            </View>
          ) : null}
        </View>

        <Text className="text-foreground text-3xl font-bold mb-4">{lesson.title}</Text>

        {/* Theory */}
        <View className="bg-surface border border-border rounded-2xl p-5 mb-5">
          <Text className="text-foreground font-bold text-base mb-3">📘 Теория</Text>
          <Text className="text-foreground leading-7 text-base">{lesson.theory}</Text>
        </View>

        {/* Vocabulary */}
        {lesson.vocabulary.length > 0 ? (
          <View>
            <Text className="text-foreground font-bold text-lg mb-3">
              📚 Словарь урока
            </Text>
            {lesson.vocabulary.map((v, idx) => (
              <View
                key={idx}
                className="bg-surface border border-border rounded-2xl p-4 mb-2 flex-row justify-between items-center"
              >
                <Text className="text-foreground font-semibold flex-1 text-base">
                  {v.word}
                </Text>
                <IconSymbol name="arrow.right" size={14} color={colors.muted} />
                <Text className="text-muted ml-3 flex-1 text-right text-base">
                  {v.translation}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      {/* Bottom CTA */}
      <View
        className="absolute bottom-0 left-0 right-0 px-5 py-4 border-t"
        style={{
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: 24,
        }}
      >
        <Button
          title={isCompleted ? "Урок пройден" : "Завершить урок"}
          onPress={handleComplete}
          disabled={isCompleted}
        />
      </View>
    </ScreenContainer>
  );
}
