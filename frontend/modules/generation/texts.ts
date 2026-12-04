// The texts for a generation job, per content type. The flashcards texts are
// approved word for word in story 3.2, the quiz texts in story 4.1, the
// model-card texts in story 7.1 (except the done text, which follows the
// others), the free-text texts in story 8.1, and the summary texts in story 9.1.
// The demo-mode texts were approved in #369.

import { messageFor, messageWithDetails } from "@/lib/messages";

import type { Job, JobKind } from "./types";

export type GenerationTexts = {
  // job-status while the job runs, and read out when it starts.
  jobText: string;
  // A failed job, whatever the code (error, time limit, restart).
  failed: (code: string | null) => string;
  // Done with fewer than chosen. Missing for a type where the student chooses
  // no scope (model cards, the summary): then fewer than requested is no message.
  fewer?: (created: number, requested: number, demo?: boolean) => string;
  // Done with nothing made.
  nothing: string;
  // Done, for the message on other pages and the end of a full job.
  done: (created: number, lectureName: string) => string;
  // Shown in the other rows while a job of this type runs in the lecture.
  waiting: string;
};

// The codes a failed job is stored with. Any other code gives the text for
// GENERATION_FAILED, so a failed job always shows the same message.
const FAILED_CODES = new Set(["GENERATION_FAILED", "GENERATION_TIMEOUT", "JOB_INTERRUPTED"]);

function failedText(content: string) {
  return (code: string | null) =>
    messageWithDetails(code && FAILED_CODES.has(code) ? code : "GENERATION_FAILED", { content });
}

// Demo mode (#369): the demo model follows fixed rules and skips what already
// exists, so «Notatene ga ikke grunnlag …» would blame the notes. The job does
// not say whether everything was made before or no rule matched, so the texts
// fit both.
const DEMO_NOTHING =
  "Demomodellen fant ikke noe nytt å lage fra disse notatene. Den følger enkle regler og lager ikke det samme to ganger.";
const DEMO_TOO_FEW_SUMMARY_POINTS =
  "Demomodellen lager høyst ett punkt per side, og et sammendrag trenger minst 5 punkter. Har du et sammendrag fra før, er det beholdt.";

// Added to TOO_FEW_SUMMARY_POINTS only when the lecture has a summary (#357).
const SUMMARY_KEPT = "Det gamle sammendraget er beholdt.";

function fewerText(content: string) {
  return (created: number, requested: number, demo = false) =>
    `Det ble laget ${created} av inntil ${requested} ${content}. ` +
    (demo ? "Demomodellen fant ikke flere i disse notatene." : "Notatene ga ikke grunnlag for flere.");
}

// A summary job also fails with TOO_FEW_SUMMARY_POINTS (fewer than 5 valid
// points), which has its own text in the message file.
const summaryFailed = failedText("sammendraget");

export const generationTexts: Record<JobKind, GenerationTexts> = {
  flashcards: {
    jobText: "Lager flashcards …",
    failed: failedText("flashcardene"),
    fewer: fewerText("flashcards"),
    nothing: "Notatene ga ikke grunnlag for flashcards. Ingenting er lagret.",
    done: (created, lectureName) => `Flashcardene er ferdige: ${created} kort i ${lectureName}.`,
    waiting: "Venter til flashcardene er ferdige",
  },
  quiz: {
    jobText: "Lager quizspørsmål …",
    failed: failedText("quizspørsmålene"),
    fewer: fewerText("spørsmål"),
    nothing: "Notatene ga ikke grunnlag for spørsmål. Ingenting er lagret.",
    done: (created, lectureName) => `Quizspørsmålene er ferdige: ${created} spørsmål i ${lectureName}.`,
    waiting: "Venter til quizspørsmålene er ferdige",
  },
  models: {
    jobText: "Lager modellkort …",
    failed: failedText("modellkortene"),
    nothing: "Vi fant ingen modeller eller lister i denne forelesningen.",
    done: (created, lectureName) => `Modellkortene er ferdige: ${created} modellkort i ${lectureName}.`,
    waiting: "Venter til modellkortene er ferdige",
  },
  freetext: {
    jobText: "Lager fritekstspørsmål …",
    failed: failedText("fritekstspørsmålene"),
    fewer: fewerText("spørsmål"),
    nothing: "Notatene ga ikke grunnlag for fritekstspørsmål. Ingenting er lagret.",
    done: (created, lectureName) => `Fritekstspørsmålene er ferdige: ${created} spørsmål i ${lectureName}.`,
    waiting: "Venter til fritekstspørsmålene er ferdige",
  },
  summary: {
    jobText: "Lager sammendrag …",
    failed: (code) => (code === "TOO_FEW_SUMMARY_POINTS" ? messageFor(code) : summaryFailed(code)),
    // A summary job is never done with nothing (fewer than 5 points fail it),
    // so this only shows if the backend and the frontend disagree.
    nothing: messageFor("TOO_FEW_SUMMARY_POINTS"),
    done: (created, lectureName) =>
      `Sammendraget er ferdig: ${created} ${created === 1 ? "punkt" : "punkter"} i ${lectureName}.`,
    waiting: "Venter til sammendraget er ferdig",
  },
};

function failedJobText(job: Job, demo: boolean, hasSummary = false): string {
  const text = generationTexts[job.kind].failed(job.error_code);
  if (job.error_code !== "TOO_FEW_SUMMARY_POINTS") return text;
  if (demo) return DEMO_TOO_FEW_SUMMARY_POINTS;
  return hasSummary ? `${text} ${SUMMARY_KEPT}` : text;
}

function nothingText(job: Job, demo: boolean): string {
  return demo ? DEMO_NOTHING : generationTexts[job.kind].nothing;
}

// What a row shows about its latest job. failed: the error and «Prøv igjen».
// nothing/fewer: a calm note. complete/running: nothing.
export type JobOutcome =
  | { type: "failed"; text: string }
  | { type: "nothing"; text: string }
  | { type: "fewer"; text: string }
  | { type: "complete" }
  | { type: "running" };

// hasSummary: whether the lecture has a summary now, for a failed summary job.
export function jobOutcome(job: Job, demo = false, hasSummary = false): JobOutcome {
  const texts = generationTexts[job.kind];
  if (job.status === "running") return { type: "running" };
  if (job.status === "failed") return { type: "failed", text: failedJobText(job, demo, hasSummary) };
  const created = job.created ?? 0;
  if (created === 0) return { type: "nothing", text: nothingText(job, demo) };
  if (created < job.requested && texts.fewer) {
    return { type: "fewer", text: texts.fewer(created, job.requested, demo) };
  }
  return { type: "complete" };
}

// The message when a job ends while the student is on another page: the
// result («Flashcardene er ferdige: 18 kort i Uke 37: Merkevare.»), the
// nothing-made text or the error text. It does not know whether the lecture
// has a summary, so it never says that the old one is kept.
export function finishedText(job: Job, lectureName: string, demo = false): string {
  if (job.status === "failed") return failedJobText(job, demo);
  const created = job.created ?? 0;
  return created === 0 ? nothingText(job, demo) : generationTexts[job.kind].done(created, lectureName);
}
