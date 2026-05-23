import { activeLesson as lesson } from "./lessonData.js";
import { scriptureDatabase } from "./scriptureDatabase.js";

const { createElement: h, useEffect, useMemo, useState } = window.React || {};
const root = window.ReactDOM?.createRoot?.(document.getElementById("root"));

const STORAGE_KEY = `bible-study:${lesson.id}:answers`;
const SCRIPTURE_COPYRIGHT =
  "Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.";
const SCRIPTURE_NOT_FOUND = "Scripture reference not found in scriptureDatabase.js.";
const SCRIPTURE_TEXT_MISSING = "Verse text has not been pasted yet for this reference.";

const responseFields = [
  "whyWrittenReflection",
  "nameOfJesusResponse",
  "matthew-fill",
  "matthew-reflection",
  "mark-fill",
  "mark-reflection",
  "luke-fill",
  "luke-reflection",
  "john-fill",
  "john-reflection",
  "everythingNeed",
  "respondingNameReflection",
  "activationPrayed",
  "challenge-0",
  "challenge-1",
  "challenge-2",
  "weeklyReflection",
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function getSavedAnswers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function isFilled(value) {
  if (typeof value === "boolean") return value;
  return Boolean(String(value || "").trim());
}

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [answers, setAnswers] = useState(getSavedAnswers);
  const [openReference, setOpenReference] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    if (!openReference) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpenReference(null);
    }

    document.body.classList.add("reader-open");
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.classList.remove("reader-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [openReference]);

  const completion = useMemo(() => {
    const completed = responseFields.filter((field) => isFilled(answers[field])).length;
    return Math.round((completed / responseFields.length) * 100);
  }, [answers]);

  const screens = [
    {
      id: "welcome",
      eyebrow: `${lesson.module} - ${lesson.lesson}`,
      title: lesson.title,
      render: () => h(WelcomeScreen, { onStart: () => setActiveStep(1) }),
    },
    {
      id: "introduction",
      eyebrow: "Introduction",
      title: "The Gospels Are Eyewitness Accounts of Jesus",
      render: () => h(Introduction, { onOpenScripture: setOpenReference }),
    },
    {
      id: "why-written",
      eyebrow: "Why Were the Gospels Written?",
      title: lesson.whyWritten.sectionTitle,
      render: () => h(WhyWritten, { answers, setAnswer, onOpenScripture: setOpenReference }),
    },
    {
      id: "core-themes",
      eyebrow: "Core Themes",
      title: "Four Witnesses. One Lord.",
      render: () => h(CoreThemes, { answers, setAnswer, onOpenScripture: setOpenReference }),
    },
    {
      id: "everything",
      eyebrow: "Jesus Is Everything You Need",
      title: "Trust His Full Revelation",
      render: () => h(EverythingNeed, { answers, setAnswer }),
    },
    {
      id: "responding-to-name",
      eyebrow: "Gospel Response",
      title: lesson.respondingToName.heading,
      render: () => h(RespondingToName, { answers, setAnswer, onOpenScripture: setOpenReference }),
    },
    {
      id: "name-of-jesus",
      eyebrow: "The Name of Jesus",
      title: lesson.nameOfJesus.heading,
      render: () => h(NameOfJesus, { answers, setAnswer, onOpenScripture: setOpenReference }),
    },
    {
      id: "activation",
      eyebrow: "Activation Moment",
      title: lesson.activation.heading,
      render: () => h(ActivationMoment, { answers, setAnswer }),
    },
    {
      id: "weekly",
      eyebrow: "Weekly Challenge",
      title: "Walk It Out",
      render: () => h(WeeklyChallenge, { answers, setAnswer }),
    },
    {
      id: "complete",
      eyebrow: "Lesson Complete",
      title: "You have finished Module 1, Lesson 1.",
      render: () =>
        h(CompletionScreen, {
          onReview: () => setActiveStep(screenIndexById.review),
          onRestart: restartLesson,
        }),
    },
    {
      id: "review",
      eyebrow: "Review My Answers",
      title: "Your Workbook Responses",
      render: () => h(ReviewScreen, { answers }),
    },
  ];
  const screenIndexById = Object.fromEntries(screens.map((screen, index) => [screen.id, index]));
  const completeStep = screenIndexById.complete;
  const reviewStep = screenIndexById.review;
  const totalLessonSteps = completeStep + 1;

  function setAnswer(field, value) {
    setAnswers((current) => ({ ...current, [field]: value }));
  }

  function restartLesson() {
    const shouldRestart = window.confirm("Restart this lesson and clear saved answers?");
    if (!shouldRestart) return;
    localStorage.removeItem(STORAGE_KEY);
    setAnswers({});
    setActiveStep(0);
  }

  const isReview = screens[activeStep].id === "review";
  return h(
    LessonLayout,
    {
      screen: screens[activeStep],
      activeStep,
      totalSteps: totalLessonSteps,
      completion,
      onBack: activeStep > 0 ? () => setActiveStep((step) => Math.max(0, step - 1)) : null,
      onNext:
        activeStep < completeStep
          ? () => setActiveStep((step) => Math.min(completeStep, step + 1))
          : activeStep === reviewStep
            ? () => setActiveStep(completeStep)
            : null,
      nextLabel: activeStep === completeStep - 1 ? "Finish Lesson" : isReview ? "Done" : "Continue",
      onRestart: restartLesson,
      isReview,
      reader: h(ScriptureModal, {
        reference: openReference,
        onClose: () => setOpenReference(null),
      }),
    },
    screens[activeStep].render(),
  );
}

function LessonLayout({
  screen,
  activeStep,
  totalSteps,
  completion,
  onBack,
  onNext,
  nextLabel,
  onRestart,
  isReview,
  reader,
  children,
}) {
  const navigationStep = Math.min(activeStep + 1, totalSteps);
  const navigationPercent = Math.round((Math.min(activeStep, totalSteps - 1) / (totalSteps - 1)) * 100);

  return h(
    "main",
    { className: "app-shell" },
    h("div", { className: "background-grid" }),
    h(
      "section",
      { className: "lesson-frame" },
      h(
        "header",
        { className: "lesson-header" },
        h(
          "div",
          null,
          h("p", { className: "eyebrow" }, screen.eyebrow),
          h("h1", null, screen.title),
        ),
        h(ProgressBar, {
          navigationStep,
          totalSteps,
          navigationPercent,
          completion,
        }),
      ),
      h("div", { className: "screen-body" }, children),
      h(
        "nav",
        { className: "lesson-nav", "aria-label": "Lesson navigation" },
        h(
          "button",
          { className: "nav-button ghost", onClick: onBack, disabled: !onBack },
          "Back",
        ),
        h(
          "button",
          { className: "nav-button subtle", onClick: onRestart },
          "Restart",
        ),
        h(
          "button",
          { className: "nav-button primary", onClick: onNext, disabled: !onNext },
          isReview ? "Return to Complete" : nextLabel,
        ),
      ),
      reader,
    ),
  );
}

function ProgressBar({ navigationStep, totalSteps, navigationPercent, completion }) {
  return h(
    "div",
    { className: "progress-panel", "aria-label": "Lesson progress" },
    h(
      "div",
      { className: "progress-copy" },
      h("span", null, `Step ${navigationStep} of ${totalSteps}`),
      h("strong", null, `${completion}% workbook complete`),
    ),
    h(
      "div",
      { className: "progress-track" },
      h("div", { className: "progress-fill", style: { width: `${navigationPercent}%` } }),
    ),
  );
}

function WelcomeScreen({ onStart }) {
  return h(
    "div",
    { className: "welcome-grid" },
    h(
      "section",
      { className: "hero-panel" },
      h("p", { className: "kicker" }, `${lesson.module} - ${lesson.lesson}`),
      h("h2", null, lesson.title),
      h("p", { className: "hero-subtitle" }, lesson.subtitle),
      h("button", { className: "start-button", onClick: onStart }, "Start Lesson"),
    ),
    h(
      "aside",
      { className: "theme-stack" },
      h(
        "article",
        { className: "theme-card" },
        h("span", null, "Theme"),
        h("p", null, lesson.theme),
      ),
      h(
        "article",
        { className: "theme-card call" },
        h("span", null, "Call to Action"),
        h("p", null, lesson.callToAction),
      ),
    ),
  );
}

function Introduction({ onOpenScripture }) {
  return h(
    "div",
    { className: "stack" },
    h(
      "article",
      { className: "teaching-card" },
      h("p", null, lesson.introduction),
    ),
    h(
      "div",
      { className: "gospel-grid" },
      lesson.gospelWitnesses.map((gospel) =>
        h(GospelCard, {
          key: gospel.name,
          gospel,
          onOpenScripture,
        }),
      ),
    ),
  );
}

function WhyWritten({ answers, setAnswer, onOpenScripture }) {
  return h(
    "div",
    { className: "stack" },
    h(TeachingNote, { text: lesson.whyWritten.teaching }),
    h(DeclarationCard, { lines: lesson.whyWritten.declaration }),
    h(ScriptureGroupGrid, {
      groups: lesson.whyWritten.scriptureGroups,
      onOpenScripture,
    }),
    h(GuidedAnswerCard, { text: lesson.whyWritten.guidedAnswer }),
    h(ReflectionQuestion, {
      id: "whyWrittenReflection",
      label: lesson.whyWritten.question,
      value: answers.whyWrittenReflection || "",
      onChange: setAnswer,
    }),
  );
}

function RespondingToName({ answers, setAnswer, onOpenScripture }) {
  return h(
    "div",
    { className: "stack" },
    h(TeachingNote, { text: lesson.respondingToName.teaching }),
    h(DeclarationCard, { lines: lesson.respondingToName.declaration }),
    h(ScriptureGroupGrid, {
      groups: lesson.respondingToName.scriptureGroups,
      onOpenScripture,
    }),
    h(DoctrineNoteCard, { title: "Baptism Into Christ", text: lesson.respondingToName.baptismNote }),
    h(ReflectionQuestion, {
      id: "respondingNameReflection",
      label: lesson.respondingToName.question,
      value: answers.respondingNameReflection || "",
      onChange: setAnswer,
    }),
  );
}

function NameOfJesus({ answers, setAnswer, onOpenScripture }) {
  return h(
    "div",
    { className: "stack" },
    h(TeachingNote, { text: lesson.nameOfJesus.teaching }),
    h(ScriptureGrid, { scriptures: lesson.nameOfJesus.scriptures, onOpenScripture }),
    h(ReflectionQuestion, {
      id: "nameOfJesusResponse",
      label: lesson.nameOfJesus.question,
      value: answers.nameOfJesusResponse || "",
      onChange: setAnswer,
    }),
  );
}

function CoreThemes({ answers, setAnswer, onOpenScripture }) {
  return h(
    "div",
    { className: "theme-grid" },
    lesson.coreThemes.map((gospel) =>
      h(GospelThemeCard, {
        key: gospel.id,
        gospel,
        answers,
        setAnswer,
        onOpenScripture,
      }),
    ),
  );
}

function EverythingNeed({ answers, setAnswer }) {
  return h(
    "div",
    { className: "stack" },
    h(
      "section",
      { className: "declaration-section" },
      h("p", { className: "declaration-lead" }, lesson.everythingNeed.declaration),
      h(
        "div",
        { className: "declaration-list" },
        lesson.everythingNeed.points.map((point) => h("article", { key: point }, point)),
      ),
      h("p", { className: "closing-line" }, lesson.everythingNeed.closing),
    ),
    h(ReflectionQuestion, {
      id: "everythingNeed",
      label: lesson.everythingNeed.question,
      value: answers.everythingNeed || "",
      onChange: setAnswer,
    }),
  );
}

function ActivationMoment({ answers, setAnswer }) {
  return h(
    "div",
    { className: "stack" },
    h(TeachingNote, { text: lesson.activation.prompt }),
    h(
      "div",
      { className: "activation-grid" },
      lesson.activation.declarations.map((declaration) =>
        h("article", { className: "activation-card", key: declaration }, declaration),
      ),
    ),
    h(
      "label",
      { className: "check-row large" },
      h("input", {
        type: "checkbox",
        checked: Boolean(answers.activationPrayed),
        onChange: (event) => setAnswer("activationPrayed", event.target.checked),
      }),
      h("span", null, lesson.activation.checkbox),
    ),
  );
}

function WeeklyChallenge({ answers, setAnswer }) {
  return h(
    "div",
    { className: "stack" },
    h(ChallengeChecklist, { answers, setAnswer }),
    h(ReflectionQuestion, {
      id: "weeklyReflection",
      label: lesson.weeklyChallenge.question,
      value: answers.weeklyReflection || "",
      onChange: setAnswer,
    }),
  );
}

function CompletionScreen({ onReview, onRestart }) {
  return h(
    "section",
    { className: "completion-panel" },
    h("div", { className: "completion-mark" }, "Complete"),
    h("h2", null, "Lesson Complete"),
    h("p", null, "You have finished Module 1, Lesson 1."),
    h(
      "div",
      { className: "completion-actions" },
      h("button", { className: "nav-button primary", onClick: onReview }, "Review My Answers"),
      h("button", { className: "nav-button ghost", onClick: onRestart }, "Restart Lesson"),
    ),
  );
}

function ReviewScreen({ answers }) {
  const rows = [
    [lesson.whyWritten.question, answers.whyWrittenReflection],
    ...lesson.coreThemes.flatMap((gospel) => [
      [gospel.fillPrompt, answers[`${gospel.id}-fill`]],
      [gospel.reflection, answers[`${gospel.id}-reflection`]],
    ]),
    [lesson.everythingNeed.question, answers.everythingNeed],
    [lesson.respondingToName.question, answers.respondingNameReflection],
    [lesson.nameOfJesus.question, answers.nameOfJesusResponse],
    [lesson.activation.checkbox, answers.activationPrayed ? "Yes" : "Not checked yet"],
    ...lesson.weeklyChallenge.items.map((item, index) => [
      item,
      answers[`challenge-${index}`] ? "Complete" : "Not checked yet",
    ]),
    [lesson.weeklyChallenge.question, answers.weeklyReflection],
  ];

  return h(
    "div",
    { className: "review-list" },
    rows.map(([question, answer]) =>
      h(
        "article",
        { className: "review-card", key: question },
        h("h3", null, question),
        h("p", null, isFilled(answer) ? String(answer) : "No answer yet."),
      ),
    ),
  );
}

function BigIdeaCard({ text }) {
  return h(
    "article",
    { className: "big-idea" },
    h("span", null, "Big Idea"),
    h("p", null, text),
  );
}

function DeclarationCard({ lines }) {
  return h(
    "article",
    { className: "declaration-card" },
    h("span", null, "Declaration"),
    h(
      "p",
      null,
      lines.map((line) => h("strong", { key: line }, line)),
    ),
  );
}

function GuidedAnswerCard({ text }) {
  return h(
    "article",
    { className: "guided-answer-card" },
    h("span", null, "Guided Student Answer"),
    h("p", null, text),
  );
}

function DoctrineNoteCard({ title, text }) {
  return h(
    "article",
    { className: "doctrine-note-card" },
    h("span", null, title),
    h("p", null, text),
  );
}

function ScriptureGroupGrid({ groups, onOpenScripture }) {
  return h(
    "div",
    { className: "scripture-group-grid" },
    groups.map((group) =>
      h(
        "article",
        { className: "scripture-group-card", key: group.title },
        h("span", null, group.title),
        h(ScriptureCardList, {
          scriptures: group.references,
          onOpenScripture,
          className: "scripture-card-list",
        }),
      ),
    ),
  );
}

function ScriptureGrid({ scriptures, onOpenScripture }) {
  return h(ScriptureCardList, { scriptures, onOpenScripture });
}

function ScriptureCardList({ scriptures, onOpenScripture, className = "scripture-grid" }) {
  return h(
    "div",
    { className },
    scriptures.map((scripture) =>
      h(ScriptureCard, {
        key: getScriptureKey(scripture),
        scripture,
        onOpenScripture,
      }),
    ),
  );
}

function ScriptureCard({ scripture, onOpenScripture }) {
  const references = getScriptureReferences(scripture);
  const supportText = getScriptureSupportText(scripture);

  return h(
    "article",
    { className: "scripture-card" },
    h("span", null, "SCRIPTURE"),
    h(ScriptureChipRow, { references, onOpenScripture }),
    supportText ? h("p", { className: "scripture-support" }, supportText) : null,
  );
}

function ScriptureChipRow({ references, onOpenScripture }) {
  return h(
    "div",
    { className: "scripture-chip-row" },
    references.map((reference) =>
      h(ScriptureChip, {
        key: reference,
        reference,
        onOpenScripture,
      }),
    ),
  );
}

function ScriptureChip({ reference, onOpenScripture }) {
  return h(
    "button",
    {
      className: "scripture-chip",
      type: "button",
      onClick: () => onOpenScripture(reference),
      "aria-label": `Read ${reference}`,
    },
    reference,
  );
}

function ScriptureModal({ reference, onClose }) {
  if (!reference) return null;

  const selectedReference = reference;
  const scripture = scriptureDatabase[selectedReference];
  const rawVerseText = String(scripture?.text || "").trim();
  const verseText = !scripture
    ? SCRIPTURE_NOT_FOUND
    : rawVerseText && !isPlaceholderVerseText(rawVerseText)
      ? rawVerseText
      : SCRIPTURE_TEXT_MISSING;

  return h(
    "div",
    { className: "scripture-reader-backdrop", role: "presentation", onClick: onClose },
    h(
      "section",
      {
        className: "scripture-reader",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "scripture-reader-title",
        onClick: (event) => event.stopPropagation(),
      },
      h("div", { className: "reader-grabber", "aria-hidden": "true" }),
      h("p", { className: "reader-label" }, "READ TOGETHER"),
      h(
        "div",
        { className: "reader-header" },
        h(
          "div",
          null,
          h("h2", { id: "scripture-reader-title" }, scripture?.reference || selectedReference),
          h("span", { className: "reader-translation" }, scripture?.translation || "NKJV"),
        ),
        h("button", { className: "reader-close", type: "button", onClick: onClose }, "Close"),
      ),
      h("div", { className: "reader-scroll" }, h("p", { className: "reader-text" }, verseText)),
      h("p", { className: "reader-copyright" }, SCRIPTURE_COPYRIGHT),
    ),
  );
}

function isPlaceholderVerseText(text) {
  const normalized = text.toLowerCase();
  return normalized.includes("pending") || normalized.includes("paste full") || normalized.includes("add licensed");
}

function getScriptureReferences(scripture) {
  if (typeof scripture === "string") return [scripture];
  if (Array.isArray(scripture.references)) return scripture.references.map(getScriptureReference);
  return [getScriptureReference(scripture)];
}

function getScriptureReference(scripture) {
  return typeof scripture === "string" ? scripture : scripture.reference;
}

function getScriptureSupportText(scripture) {
  return typeof scripture === "string" ? "" : scripture.supportText || "";
}

function getScriptureKey(scripture) {
  return getScriptureReferences(scripture).join("|");
}

function TeachingNote({ text }) {
  return h(
    "article",
    { className: "teaching-note" },
    h("p", null, text),
  );
}

function ReflectionQuestion({ id, label, value, onChange }) {
  return h(
    "label",
    { className: "reflection-card" },
    h("span", null, label),
    h("textarea", {
      value,
      onChange: (event) => onChange(id, event.target.value),
      placeholder: "Type your response here...",
      rows: 6,
    }),
  );
}

function FillBlankQuestion({ id, prompt, value, onChange }) {
  const [before, after] = prompt.split("________");

  return h(
    "label",
    { className: "fill-card" },
    h("span", null, "Fill in the blank"),
    h(
      "p",
      null,
      before,
      h("input", {
        value,
        onChange: (event) => onChange(id, event.target.value),
        "aria-label": prompt,
      }),
      after,
    ),
  );
}

function GospelCard({ gospel, onOpenScripture }) {
  return h(
    "article",
    { className: cx("gospel-card", `accent-${gospel.accent}`) },
    h("span", null, gospel.name),
    h("p", null, gospel.witness),
    h(ScriptureCardList, {
      scriptures: gospel.scriptures,
      onOpenScripture,
      className: "gospel-scripture-list",
    }),
  );
}

function GospelThemeCard({ gospel, answers, setAnswer, onOpenScripture }) {
  return h(
    "article",
    { className: cx("theme-study-card", `accent-${gospel.accent}`) },
    h("div", { className: "theme-card-heading" }, h("span", null, gospel.name), h("h2", null, gospel.title)),
    h(ScriptureGrid, { scriptures: gospel.scriptures, onOpenScripture }),
    h(FillBlankQuestion, {
      id: `${gospel.id}-fill`,
      prompt: gospel.fillPrompt,
      value: answers[`${gospel.id}-fill`] || "",
      onChange: setAnswer,
    }),
    h(ReflectionQuestion, {
      id: `${gospel.id}-reflection`,
      label: gospel.reflection,
      value: answers[`${gospel.id}-reflection`] || "",
      onChange: setAnswer,
    }),
  );
}

function ChallengeChecklist({ answers, setAnswer }) {
  return h(
    "div",
    { className: "challenge-list" },
    lesson.weeklyChallenge.items.map((item, index) =>
      h(
        "label",
        { className: "check-row", key: item },
        h("input", {
          type: "checkbox",
          checked: Boolean(answers[`challenge-${index}`]),
          onChange: (event) => setAnswer(`challenge-${index}`, event.target.checked),
        }),
        h("span", null, item),
      ),
    ),
  );
}

if (!window.React || !window.ReactDOM) {
  document.getElementById("root").innerHTML =
    '<div class="boot-screen"><p>React could not load. Check your internet connection or vendor React locally.</p></div>';
} else {
  root.render(h(App));
}
