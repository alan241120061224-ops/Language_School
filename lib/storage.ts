import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  USER: "lb.user",
  PROGRESS: "lb.progress",
  LEARNED_WORDS: "lb.learnedWords",
  BOOKINGS: "lb.bookings",
  ONBOARDING: "lb.onboardingDone",
};

export type UserProfile = {
  name: string;
  preferredLanguage: string; // language code
  learningGoal: number; // слов в день
  createdAt: number;
};

export type CourseProgress = {
  courseId: string;
  completedLessonIds: string[];
};

export type Booking = {
  id: string;
  courseId: string;
  teacherId: string;
  date: string; // ISO дата
  time: string; // 'HH:MM'
  format: "online" | "offline";
  createdAt: number;
};

async function getJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function setJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

// User
export const getUser = (): Promise<UserProfile | null> =>
  getJSON<UserProfile | null>(KEYS.USER, null);
export const saveUser = (user: UserProfile) => setJSON(KEYS.USER, user);

// Progress
export const getAllProgress = (): Promise<CourseProgress[]> =>
  getJSON<CourseProgress[]>(KEYS.PROGRESS, []);

export async function markLessonCompleted(courseId: string, lessonId: string): Promise<void> {
  const all = await getAllProgress();
  const existing = all.find((p) => p.courseId === courseId);
  if (existing) {
    if (!existing.completedLessonIds.includes(lessonId)) {
      existing.completedLessonIds.push(lessonId);
    }
  } else {
    all.push({ courseId, completedLessonIds: [lessonId] });
  }
  await setJSON(KEYS.PROGRESS, all);
}

export async function getProgressForCourse(courseId: string): Promise<string[]> {
  const all = await getAllProgress();
  return all.find((p) => p.courseId === courseId)?.completedLessonIds ?? [];
}

// Learned words
export const getLearnedWords = (): Promise<string[]> => getJSON<string[]>(KEYS.LEARNED_WORDS, []);

export async function addLearnedWord(cardId: string): Promise<void> {
  const all = await getLearnedWords();
  if (!all.includes(cardId)) {
    all.push(cardId);
    await setJSON(KEYS.LEARNED_WORDS, all);
  }
}

// Bookings
export const getBookings = (): Promise<Booking[]> => getJSON<Booking[]>(KEYS.BOOKINGS, []);

export async function addBooking(booking: Booking): Promise<void> {
  const all = await getBookings();
  all.push(booking);
  await setJSON(KEYS.BOOKINGS, all);
}

export async function removeBooking(id: string): Promise<void> {
  const all = await getBookings();
  await setJSON(
    KEYS.BOOKINGS,
    all.filter((b) => b.id !== id),
  );
}

// Onboarding
export const isOnboardingDone = (): Promise<boolean> => getJSON<boolean>(KEYS.ONBOARDING, false);
export const setOnboardingDone = () => setJSON(KEYS.ONBOARDING, true);

// Reset (для тестов)
export async function resetAll() {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}
