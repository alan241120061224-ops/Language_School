import { Pressable, Text, View } from "react-native";
import { Course, getLanguageByCode, getTeacherById } from "@/lib/data";
import { router } from "expo-router";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

interface Props {
  course: Course;
  variant?: "default" | "compact";
}

export function CourseCard({ course, variant = "default" }: Props) {
  const language = getLanguageByCode(course.languageCode);
  const teacher = getTeacherById(course.teacherId);
  const colors = useColors();

  const handlePress = () => {
    router.push(`/course/${course.id}` as never);
  };

  if (variant === "compact") {
    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => (pressed ? { opacity: 0.7 } : null)}
      >
        <View className="bg-surface rounded-2xl p-4 border border-border w-56 mr-3">
          <Text className="text-3xl mb-2">{course.emoji}</Text>
          <Text className="text-foreground font-semibold text-base" numberOfLines={2}>
            {course.title}
          </Text>
          <View className="flex-row items-center mt-2">
            <Text className="text-muted text-xs">{language?.name} · {course.level}</Text>
          </View>
          <View className="flex-row items-center mt-2">
            <IconSymbol name="star.fill" size={12} color={colors.accent} />
            <Text className="text-muted text-xs ml-1">{course.rating.toFixed(1)}</Text>
            <Text className="text-muted text-xs ml-2">· {course.studentsCount} студ.</Text>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
    >
      <View className="bg-surface rounded-2xl p-4 mb-3 border border-border flex-row">
        <View className="w-16 h-16 rounded-2xl bg-background items-center justify-center mr-3">
          <Text className="text-4xl">{course.emoji}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-foreground font-semibold text-base mb-1" numberOfLines={2}>
            {course.title}
          </Text>
          <Text className="text-muted text-xs" numberOfLines={1}>
            {teacher?.name}
          </Text>
          <View className="flex-row items-center mt-2 flex-wrap">
            <View className="bg-primary/10 px-2 py-0.5 rounded-full mr-2">
              <Text className="text-primary text-xs font-semibold">{course.level}</Text>
            </View>
            <Text className="text-muted text-xs">{language?.flag} {language?.name}</Text>
            <View className="flex-row items-center ml-2">
              <IconSymbol name="star.fill" size={12} color={colors.accent} />
              <Text className="text-muted text-xs ml-1">{course.rating.toFixed(1)}</Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
