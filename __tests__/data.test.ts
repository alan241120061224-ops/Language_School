import { describe, it, expect } from "vitest";
import {
  COURSES,
  LANGUAGES,
  TEACHERS,
  DECKS,
  ARTICLES,
  LEVELS,
  getCourseById,
  getLanguageByCode,
  getTeacherById,
  getDeckById,
  getArticleById,
} from "../lib/data";

describe("LinguaBridge static data", () => {
  it("содержит как минимум 4 языка", () => {
    expect(LANGUAGES.length).toBeGreaterThanOrEqual(4);
    LANGUAGES.forEach((l) => {
      expect(l.code).toBeTruthy();
      expect(l.name).toBeTruthy();
      expect(l.flag).toBeTruthy();
    });
  });

  it("содержит уровни от A1 до C2", () => {
    expect(LEVELS).toEqual(["A1", "A2", "B1", "B2", "C1", "C2"]);
  });

  it("содержит как минимум 3 преподавателя с корректными данными", () => {
    expect(TEACHERS.length).toBeGreaterThanOrEqual(3);
    TEACHERS.forEach((t) => {
      expect(t.id).toBeTruthy();
      expect(t.name).toBeTruthy();
      expect(t.experienceYears).toBeGreaterThan(0);
      expect(t.rating).toBeGreaterThan(0);
      expect(t.rating).toBeLessThanOrEqual(5);
    });
  });

  it("каждый курс ссылается на существующий язык и преподавателя", () => {
    expect(COURSES.length).toBeGreaterThan(0);
    COURSES.forEach((c) => {
      expect(getLanguageByCode(c.languageCode)).toBeTruthy();
      expect(getTeacherById(c.teacherId)).toBeTruthy();
      expect(c.lessons.length).toBeGreaterThan(0);
      expect(c.pricePerMonth).toBeGreaterThan(0);
    });
  });

  it("каждый урок имеет теорию и словарь", () => {
    COURSES.forEach((c) => {
      c.lessons.forEach((l) => {
        expect(l.title.length).toBeGreaterThan(0);
        expect(l.theory.length).toBeGreaterThan(20);
        expect(l.duration).toBeGreaterThan(0);
        expect(Array.isArray(l.vocabulary)).toBe(true);
      });
    });
  });

  it("каждая колода содержит карточки с переводом и примером", () => {
    expect(DECKS.length).toBeGreaterThan(0);
    DECKS.forEach((d) => {
      expect(d.cards.length).toBeGreaterThan(0);
      d.cards.forEach((card) => {
        expect(card.word).toBeTruthy();
        expect(card.translation).toBeTruthy();
        expect(card.example).toBeTruthy();
      });
    });
  });

  it("содержит статьи в разделе Ресурсы", () => {
    expect(ARTICLES.length).toBeGreaterThanOrEqual(3);
    ARTICLES.forEach((a) => {
      expect(a.title).toBeTruthy();
      expect(a.content.length).toBeGreaterThan(50);
      expect(a.readingMinutes).toBeGreaterThan(0);
    });
  });

  it("геттеры по id возвращают корректные объекты", () => {
    const c = COURSES[0];
    expect(getCourseById(c.id)?.id).toBe(c.id);
    expect(getCourseById("wrong-id")).toBeUndefined();

    const d = DECKS[0];
    expect(getDeckById(d.id)?.id).toBe(d.id);

    const a = ARTICLES[0];
    expect(getArticleById(a.id)?.id).toBe(a.id);
  });

  it("уникальные id для всех курсов", () => {
    const ids = COURSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
