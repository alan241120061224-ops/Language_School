import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  Booking,
  CourseProgress,
  UserProfile,
  addBooking as addBookingStore,
  addLearnedWord as addLearnedWordStore,
  getAllProgress,
  getBookings,
  getLearnedWords,
  getUser,
  isOnboardingDone,
  markLessonCompleted as markLessonCompletedStore,
  removeBooking as removeBookingStore,
  saveUser,
  setOnboardingDone as setOnboardingDoneStore,
} from "./storage";

interface AppStateContextValue {
  loading: boolean;
  user: UserProfile | null;
  onboardingDone: boolean;
  progress: CourseProgress[];
  learnedWords: string[];
  bookings: Booking[];
  setUser: (user: UserProfile) => Promise<void>;
  finishOnboarding: () => Promise<void>;
  completeLesson: (courseId: string, lessonId: string) => Promise<void>;
  learnCard: (cardId: string) => Promise<void>;
  addBooking: (booking: Booking) => Promise<void>;
  removeBooking: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [user, setUserState] = useState<UserProfile | null>(null);
  const [onboardingDone, setOnboardingDoneState] = useState(false);
  const [progress, setProgress] = useState<CourseProgress[]>([]);
  const [learnedWords, setLearnedWords] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const refresh = useCallback(async () => {
    const [u, ob, pr, lw, bk] = await Promise.all([
      getUser(),
      isOnboardingDone(),
      getAllProgress(),
      getLearnedWords(),
      getBookings(),
    ]);
    setUserState(u);
    setOnboardingDoneState(ob);
    setProgress(pr);
    setLearnedWords(lw);
    setBookings(bk);
  }, []);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [refresh]);

  const setUser = useCallback(async (u: UserProfile) => {
    await saveUser(u);
    setUserState(u);
  }, []);

  const finishOnboarding = useCallback(async () => {
    await setOnboardingDoneStore();
    setOnboardingDoneState(true);
  }, []);

  const completeLesson = useCallback(async (courseId: string, lessonId: string) => {
    await markLessonCompletedStore(courseId, lessonId);
    const pr = await getAllProgress();
    setProgress(pr);
  }, []);

  const learnCard = useCallback(async (cardId: string) => {
    await addLearnedWordStore(cardId);
    const lw = await getLearnedWords();
    setLearnedWords(lw);
  }, []);

  const addBooking = useCallback(async (booking: Booking) => {
    await addBookingStore(booking);
    const bk = await getBookings();
    setBookings(bk);
  }, []);

  const removeBooking = useCallback(async (id: string) => {
    await removeBookingStore(id);
    const bk = await getBookings();
    setBookings(bk);
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      loading,
      user,
      onboardingDone,
      progress,
      learnedWords,
      bookings,
      setUser,
      finishOnboarding,
      completeLesson,
      learnCard,
      addBooking,
      removeBooking,
      refresh,
    }),
    [
      loading,
      user,
      onboardingDone,
      progress,
      learnedWords,
      bookings,
      setUser,
      finishOnboarding,
      completeLesson,
      learnCard,
      addBooking,
      removeBooking,
      refresh,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
