import { useState } from "react";
import { Text, View, Pressable, TextInput, ScrollView, Image } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Button } from "@/components/ui/button";
import { LANGUAGES } from "@/lib/data";
import { useAppState } from "@/lib/app-state";
import { useColors } from "@/hooks/use-colors";
import { router } from "expo-router";

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<string>("en");
  const [goal, setGoal] = useState(10);
  const colors = useColors();
  const { setUser, finishOnboarding } = useAppState();

  const handleFinish = async () => {
    await setUser({
      name: name.trim() || "Студент",
      preferredLanguage: language,
      learningGoal: goal,
      createdAt: Date.now(),
    });
    await finishOnboarding();
    router.replace("/" as never);
  };

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24 }} showsVerticalScrollIndicator={false}>
        {/* Progress dots */}
        <View className="flex-row justify-center mb-8 mt-4">
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              className="h-2 rounded-full mx-1"
              style={{
                width: i === step ? 24 : 8,
                backgroundColor: i === step ? colors.primary : colors.border,
              }}
            />
          ))}
        </View>

        {step === 0 ? (
          <View className="flex-1">
            <View className="items-center mb-8">
              <View
                className="w-32 h-32 rounded-3xl items-center justify-center mb-6 overflow-hidden"
                style={{ backgroundColor: colors.primary }}
              >
                <Image
                  source={require("@/assets/images/icon.png")}
                  style={{ width: 128, height: 128 }}
                  resizeMode="cover"
                />
              </View>
              <Text className="text-foreground text-3xl font-bold text-center">
                Добро пожаловать в LinguaBridge
              </Text>
              <Text className="text-muted text-base text-center mt-3 leading-6">
                Современная школа перевода и языков. Учитесь в удобном темпе и становитесь
                профессиональным переводчиком.
              </Text>
            </View>

            <View className="bg-surface border border-border rounded-2xl p-5 mb-3">
              <Text className="text-foreground font-semibold mb-2">Как вас зовут?</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Введите имя"
                placeholderTextColor={colors.muted}
                className="text-foreground text-base py-2"
                style={{ color: colors.foreground }}
                returnKeyType="done"
              />
            </View>
          </View>
        ) : null}

        {step === 1 ? (
          <View className="flex-1">
            <Text className="text-foreground text-3xl font-bold mb-2">
              Какой язык изучаете?
            </Text>
            <Text className="text-muted text-base mb-6">
              Выберите основной язык — мы подберём для вас курсы.
            </Text>
            <View>
              {LANGUAGES.map((lang) => {
                const selected = language === lang.code;
                return (
                  <Pressable
                    key={lang.code}
                    onPress={() => setLanguage(lang.code)}
                    style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
                  >
                    <View
                      className="bg-surface rounded-2xl p-4 mb-2 flex-row items-center border-2"
                      style={{
                        borderColor: selected ? colors.primary : colors.border,
                      }}
                    >
                      <Text className="text-3xl mr-3">{lang.flag}</Text>
                      <Text className="text-foreground font-semibold text-base flex-1">
                        {lang.name}
                      </Text>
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
          </View>
        ) : null}

        {step === 2 ? (
          <View className="flex-1">
            <Text className="text-foreground text-3xl font-bold mb-2">
              Цель на день
            </Text>
            <Text className="text-muted text-base mb-6">
              Сколько новых слов вы хотите изучать каждый день?
            </Text>
            <View className="flex-row flex-wrap gap-3">
              {[5, 10, 15, 20, 30].map((g) => {
                const selected = goal === g;
                return (
                  <Pressable
                    key={g}
                    onPress={() => setGoal(g)}
                    style={({ pressed }) => (pressed ? { opacity: 0.75 } : null)}
                  >
                    <View
                      className="rounded-2xl px-6 py-4 border-2"
                      style={{
                        borderColor: selected ? colors.primary : colors.border,
                        backgroundColor: selected ? colors.primary : colors.surface,
                      }}
                    >
                      <Text
                        className="font-bold text-lg"
                        style={{
                          color: selected ? "#ffffff" : colors.foreground,
                        }}
                      >
                        {g}
                      </Text>
                      <Text
                        className="text-xs mt-0.5"
                        style={{
                          color: selected ? "rgba(255,255,255,0.85)" : colors.muted,
                        }}
                      >
                        слов
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
            <Text className="text-muted text-xs mt-6 leading-5">
              Цель можно изменить позже в настройках профиля. Регулярные занятия даже по 10 минут
              в день дают значительные результаты.
            </Text>
          </View>
        ) : null}

        {/* Buttons */}
        <View className="mt-6 flex-row gap-3">
          {step > 0 ? (
            <View className="flex-1">
              <Button
                title="Назад"
                onPress={() => setStep(step - 1)}
                variant="secondary"
              />
            </View>
          ) : null}
          <View className="flex-1">
            {step < 2 ? (
              <Button
                title="Далее"
                onPress={() => setStep(step + 1)}
                disabled={step === 0 && name.trim().length === 0}
              />
            ) : (
              <Button title="Начать обучение" onPress={handleFinish} />
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
