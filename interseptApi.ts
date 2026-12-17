import { completeJeeAdvancedQuestion as paperResponses } from "./jeeAdvancedQuestion";

const interceptedPath = /^\/api\/v1\/test\/user\/test\/[^/]+$/;
const difficultyOrder: Record<string, number> = {
  easy: 0,
  medium: 1,
  moderate: 1,
  hard: 2,
};
const subjectOrder = ["Mathematics", "Physics", "Chemistry"] as const;

export interface MockQuestion {
  chapter?: string | null;
  difficulty?: string | null;
  marks?: number;
  negMarks?: number;
  question_id?: string;
  subject?: string;
  topic?: string | null;
  [key: string]: unknown;
}

export interface MockSection {
  description?: unknown;
  id?: string;
  instructions?: unknown;
  maxMarks?: number;
  maxNegMarks?: number;
  optional?: unknown[];
  questions: MockQuestion[];
  timeAllotted?: number;
  title: string;
  totalQuestions?: number;
  [key: string]: unknown;
}

export interface MockTestResponse {
  data: {
    maxMarks?: number;
    maxNegMarks?: number;
    sections: MockSection[];
    testId?: string;
    timeAllotted?: number;
    title?: string;
    totalQuestions?: number;
    [key: string]: unknown;
  };
  statusCode: number;
  [key: string]: unknown;
}

interface MergedSection {
  section: MockSection;
  questions: Array<{ question: MockQuestion; sourceOrder: number }>;
  subject: (typeof subjectOrder)[number];
  sectionNumber: number;
  maxMarks: number;
  maxNegMarks: number;
  timeAllotted: number;
}

function getSectionIdentity(section: MockSection): {
  subject: (typeof subjectOrder)[number];
  sectionNumber: number;
} {
  const match =
    /^(Physics|Chemistry|Mathematics|Maths)\s*-\s*Section\s*(\d+)/i.exec(
      section.title.trim(),
    );

  if (!match) {
    throw new Error(`Unsupported JEE Advanced section title: ${section.title}`);
  }

  const matchedSubject =
    match[1].toLowerCase() === "maths" ? "Mathematics" : match[1];
  const subject = subjectOrder.find(
    (candidate) => candidate.toLowerCase() === matchedSubject.toLowerCase(),
  );

  if (!subject) {
    throw new Error(`Unsupported subject in section title: ${section.title}`);
  }

  return { subject, sectionNumber: Number(match[2]) };
}

function compareText(left?: string | null, right?: string | null): number {
  return (left ?? "").localeCompare(right ?? "", undefined, {
    sensitivity: "base",
  });
}

function difficultyRank(difficulty?: string | null): number {
  return difficultyOrder[difficulty?.toLowerCase() ?? ""] ?? 3;
}

function finiteOrZero(value: number | undefined): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function mergeJeeAdvancedTestFixtures(
  responses: readonly MockTestResponse[],
): MockTestResponse {
  if (responses.length === 0) {
    throw new Error("Provide at least one JEE Advanced paper response.");
  }

  const mergedSections = new Map<string, MergedSection>();
  let sourceOrder = 0;

  for (const response of responses) {
    for (const section of response.data.sections) {
      const { subject, sectionNumber } = getSectionIdentity(section);

      if ((section.optional?.length ?? 0) > 0) {
        throw new Error(
          `Cannot merge optional-question groups in ${section.title}.`,
        );
      }

      const key = `${subject}|${sectionNumber}`;
      let merged = mergedSections.get(key);

      if (!merged) {
        merged = {
          section,
          questions: [],
          subject,
          sectionNumber,
          maxMarks: 0,
          maxNegMarks: 0,
          timeAllotted: 0,
        };
        mergedSections.set(key, merged);
      }

      merged.maxMarks += finiteOrZero(section.maxMarks);
      merged.maxNegMarks += finiteOrZero(section.maxNegMarks);
      merged.timeAllotted += finiteOrZero(section.timeAllotted);

      for (const question of section.questions) {
        merged.questions.push({ question, sourceOrder });
        sourceOrder += 1;
      }
    }
  }

  const sections = [...mergedSections.values()].map((merged) => {
    const questions = merged.questions
      .sort(
        (left, right) =>
          compareText(left.question.topic, right.question.topic) ||
          difficultyRank(left.question.difficulty) -
            difficultyRank(right.question.difficulty) ||
          compareText(left.question.chapter, right.question.chapter) ||
          left.sourceOrder - right.sourceOrder,
      )
      .map(({ question }) => question);

    return {
      ...merged.section,
      id: `combined-${merged.subject.toLowerCase()}-section-${merged.sectionNumber}`,
      title: `${merged.subject} - Section ${merged.sectionNumber}`,
      optional: [],
      questions,
      totalQuestions: questions.length,
      maxMarks: merged.maxMarks,
      maxNegMarks: merged.maxNegMarks,
      timeAllotted: merged.timeAllotted,
    };
  });

  const totalQuestions = sections.reduce(
    (total, section) => total + (section.totalQuestions ?? 0),
    0,
  );
  const maxMarks = sections.reduce(
    (total, section) => total + finiteOrZero(section.maxMarks),
    0,
  );
  const maxNegMarks = sections.reduce(
    (total, section) => total + finiteOrZero(section.maxNegMarks),
    0,
  );
  const timeAllotted = sections.reduce(
    (total, section) => total + finiteOrZero(section.timeAllotted),
    0,
  );

  const firstResponse = responses[0];
  const data = firstResponse.data;

  return {
    ...firstResponse,
    data: {
      ...data,
      testId: "combined-jee-advanced-papers",
      title: "Combined JEE Advanced Papers (2013-2026)",
      sections,
      totalQuestions,
      maxMarks,
      maxNegMarks,
      timeAllotted,
    },
  };
}

export const completeJeeAdvancedQuestion =
  mergeJeeAdvancedTestFixtures(paperResponses);

export function installApiInterceptor(): () => void {
  if (
    typeof window === "undefined" ||
    window.location.hostname !== "room.examgoal.com"
  ) {
    throw new Error(
      "Install the interceptor from an ExamGOAL test page in the browser.",
    );
  }

  const originalFetch = globalThis.fetch;
  const interceptedFetch: typeof fetch = async (input, init) => {
    const requestUrl =
      typeof input === "string" || input instanceof URL ? input : input.url;
    const url = new URL(requestUrl, window.location.origin);
    const method =
      init?.method ??
      (typeof Request !== "undefined" && input instanceof Request
        ? input.method
        : "GET");

    if (
      url.origin === "https://room.examgoal.com" &&
      interceptedPath.test(url.pathname) &&
      method.toUpperCase() === "GET"
    ) {
      const testId = url.pathname.split("/").at(-1);
      const response = {
        ...completeJeeAdvancedQuestion,
        data: {
          ...completeJeeAdvancedQuestion.data,
          testId,
        },
      };

      return new Response(JSON.stringify(response), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return originalFetch.call(globalThis, input, init);
  };

  globalThis.fetch = interceptedFetch;

  return () => {
    if (globalThis.fetch === interceptedFetch) {
      globalThis.fetch = originalFetch;
    }
  };
}
