import { ScrollView, Text, View, Pressable, Platform, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLocalSearchParams, router } from "expo-router";
import { getCourseById, getTeacherById, TEACHERS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useAppState } from "@/lib/app-state";
import { useMemo, useState } from "react";
import * as Haptics from "expo-haptics";

const TIMES = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];

function getNextDays(n: number): Date[] {
  const days: Date[] = [];
  const today = new Date();
  for (let i = 1; i <= n; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

const DAY_NAMES = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

export default function BookingScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const colors = useColors();
  const { addBooking } = useAppState();
  const course = getCourseById(courseId || "");

  const defaultTeacherId = course?.teacherId ?? TEACHERS[0].id;
  const [teacherId, setTeacherId] = useState(defaultTeacherId);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [format, setFormat] = useState<"online" | "offline">("online");

  const days = useMemo(() => getNextDays(14), []);

  if (!course) {
    return (
      <ScreenContainer className="items-center justify-center px-5">
        <Text className="text-foreground">Курс не найден</Text>
      </ScreenContainer>
    );
  }

  const canConfirm = date && time && teacherId;

  const handleConfirm = async () => {
    if (!canConfirm || !date || !time) return;
    await addBooking({
      id: `bk-${Date.now()}`,
      courseId: course.id,
      teacherId,
      date: date.toISOString(),
      time,
      format,
      createdAt: Date.now(),
    });
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
    if (Platform.OS === "web") {
      window.alert("Запись создана! Преподаватель свяжется с вами для подтверждения.");
    } else {
      Alert.alert("Готово!", "Запись создана. Преподаватель свяжется с вами для подтверждения.");
    }
    router.back();
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      {/* Top bar */}
      <View className="flex-row items-center justify-between px-3 py-2">
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <View className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center">
            <IconSymbol name="xmark" size={20} color={colors.foreground} />
          </View>
        </Pressable>
        <Text className="text-foreground font-semibold text-base">Запись на урок</Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Course summary */}
        <View className="mx-5 mt-3 mb-5 bg-surface border border-border rounded-2xl p-4 flex-row items-center">
          <Text className="text-3xl mr-3">{course.emoji}</Text>
          <View className="flex-1">
            <Text className="text-foreground font-semibold" numberOfLines={1}>
              {course.title}
            </Text>
            <Text className="text-muted text-xs">Уровень {course.level}</Text>
          </View>
        </View>

        {/* Format */}
        <View className="px-5 mb-5">
          <Text className="text-foreground font-bold text-base mb-3">Формат урока</Text>
          <View className="flex-row gap-3">
            {[
              { key: "online", icon: "🖥️", label: "Онлайн" },
              { key: "offline", icon: "🏫", label: "Офлайн" },
            ].map((f) => {
              const selected = format === f.key;
              return (
                <Pressable
                  key={f.key}
                  onPress={() => setFormat(f.key as "online" | "offline")}
                  style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
                  className="flex-1"
                >
                  <View
                    className="rounded-2xl py-4 items-center border-2"
                    style={{
                      backgroundColor: selected ? colors.primary : colors.surface,
                      borderColor: selected ? colors.primary : colors.border,
                    }}
                  >
                    <Text className="text-2xl mb-1">{f.icon}</Text>
                    <Text
                      className="font-semibold text-sm"
                      style={{ color: selected ? "#ffffff" : colors.foreground }}
                    >
                      {f.label}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Teacher */}
        <View className="px-5 mb-5">
          <Text className="text-foreground font-bold text-base mb-3">Преподаватель</Text>
          {TEACHERS.map((t) => {
            const selected = teacherId === t.id;
            return (
              <Pressable
                key={t.id}
                onPress={() => setTeacherId(t.id)}
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
              >
                <View
                  className="rounded-2xl p-3 mb-2 flex-row items-center border-2"
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: selected ? colors.primary : colors.border,
                  }}
                >
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center mr-3"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <Text className="text-white font-bold">
                      {t.name.split(" ").map((p) => p[0]).join("")}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-foreground font-semibold" numberOfLines={1}>
                      {t.name}
                    </Text>
                    <Text className="text-muted text-xs" numberOfLines={1}>
                      {t.title}
                    </Text>
                  </View>
                  {selected ? (
                    <View
                      className="w-6 h-6 rounded-full items-center justify-center"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Date */}
        <View className="mb-5">
          <Text className="text-foreground font-bold text-base mb-3 px-5">Дата</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
            {days.map((d) => {
              const selected = date?.toDateString() === d.toDateString();
              return (
                <Pressable
                  key={d.toISOString()}
                  onPress={() => setDate(d)}
                  style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
                >
                  <View
                    className="rounded-2xl px-3 py-3 mr-2 items-center border-2"
                    style={{
                      backgroundColor: selected ? colors.primary : colors.surface,
                      borderColor: selected ? colors.primary : colors.border,
                      minWidth: 60,
                    }}
                  >
                    <Text
                      className="text-xs font-semibold"
                      style={{
                        color: selected ? "rgba(255,255,255,0.85)" : colors.muted,
                      }}
                    >
                      {DAY_NAMES[d.getDay()]}
                    </Text>
                    <Text
                      className="text-xl font-bold mt-0.5"
                      style={{ color: selected ? "#ffffff" : colors.foreground }}
                    >
                      {d.getDate()}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Time */}
        <View className="px-5 mb-5">
          <Text className="text-foreground font-bold text-base mb-3">Время</Text>
          <View className="flex-row flex-wrap gap-2">
            {TIMES.map((t) => {
              const selected = time === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setTime(t)}
                  style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
                >
                  <View
                    className="rounded-full px-5 py-2.5 border-2"
                    style={{
                      backgroundColor: selected ? colors.primary : colors.surface,
                      borderColor: selected ? colors.primary : colors.border,
                    }}
                  >
                    <Text
                      className="font-semibold"
                      style={{ color: selected ? "#ffffff" : colors.foreground }}
                    >
                      {t}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* CTA */}
      <View
        className="absolute bottom-0 left-0 right-0 px-5 py-4 border-t"
        style={{
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: 24,
        }}
      >
        <Button
          title="Подтвердить запись"
          onPress={handleConfirm}
          disabled={!canConfirm}
        />
      </View>
    </ScreenContainer>
  );
}
