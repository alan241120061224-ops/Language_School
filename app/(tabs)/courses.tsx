import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { COURSES, LANGUAGES, LEVELS } from "@/lib/data";
import { CourseCard } from "@/components/course-card";
import { useMemo, useState } from "react";
import { useColors } from "@/hooks/use-colors";

export default function CoursesScreen() {
  const colors = useColors();
  const [langFilter, setLangFilter] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      if (langFilter && c.languageCode !== langFilter) return false;
      if (levelFilter && c.level !== levelFilter) return false;
      return true;
    });
  }, [langFilter, levelFilter]);

  return (
    <ScreenContainer>
      <View className="px-5 pt-2 pb-4">
        <Text className="text-foreground text-3xl font-bold">Курсы</Text>
        <Text className="text-muted text-sm mt-1">
          {filtered.length} {filtered.length === 1 ? "курс" : "курсов"} доступно
        </Text>
      </View>

      {/* Language filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 8 }}
      >
        <Pressable
          onPress={() => setLangFilter(null)}
          style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
        >
          <View
            className="px-4 py-2 rounded-full mr-2 border"
            style={{
              backgroundColor: langFilter === null ? colors.primary : colors.surface,
              borderColor: langFilter === null ? colors.primary : colors.border,
            }}
          >
            <Text
              className="font-semibold text-sm"
              style={{ color: langFilter === null ? "#ffffff" : colors.foreground }}
            >
              Все
            </Text>
          </View>
        </Pressable>
        {LANGUAGES.map((lang) => (
          <Pressable
            key={lang.code}
            onPress={() => setLangFilter(langFilter === lang.code ? null : lang.code)}
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
          >
            <View
              className="px-4 py-2 rounded-full mr-2 border flex-row items-center"
              style={{
                backgroundColor: langFilter === lang.code ? colors.primary : colors.surface,
                borderColor: langFilter === lang.code ? colors.primary : colors.border,
              }}
            >
              <Text className="text-sm mr-1.5">{lang.flag}</Text>
              <Text
                className="font-semibold text-sm"
                style={{
                  color: langFilter === lang.code ? "#ffffff" : colors.foreground,
                }}
              >
                {lang.name}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Level filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 }}
      >
        <Pressable
          onPress={() => setLevelFilter(null)}
          style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
        >
          <View
            className="px-3 py-1.5 rounded-full mr-2 border"
            style={{
              backgroundColor: levelFilter === null ? colors.foreground : "transparent",
              borderColor: levelFilter === null ? colors.foreground : colors.border,
            }}
          >
            <Text
              className="font-semibold text-xs"
              style={{ color: levelFilter === null ? colors.background : colors.muted }}
            >
              Все уровни
            </Text>
          </View>
        </Pressable>
        {LEVELS.map((lv) => (
          <Pressable
            key={lv}
            onPress={() => setLevelFilter(levelFilter === lv ? null : lv)}
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
          >
            <View
              className="px-3 py-1.5 rounded-full mr-2 border"
              style={{
                backgroundColor: levelFilter === lv ? colors.foreground : "transparent",
                borderColor: levelFilter === lv ? colors.foreground : colors.border,
              }}
            >
              <Text
                className="font-semibold text-xs"
                style={{ color: levelFilter === lv ? colors.background : colors.muted }}
              >
                {lv}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: 8, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View className="items-center py-20">
            <Text className="text-foreground font-semibold text-lg">
              Ничего не найдено
            </Text>
            <Text className="text-muted text-sm mt-1">
              Попробуйте изменить фильтры
            </Text>
          </View>
        ) : (
          filtered.map((c) => <CourseCard key={c.id} course={c} />)
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
