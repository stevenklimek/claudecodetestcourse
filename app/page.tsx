"use client";

import { useState } from "react";
import {
  questions,
  calculateResult,
  type Personality,
  type PersonalityResult,
} from "./quizData";

type QuizState = "start" | "quiz" | "result";

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          What&apos;s Your{" "}
          <span className="text-[var(--accent)]">Coffee Personality</span>?
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
          Answer 6 quick questions and discover which coffee matches your vibe.
        </p>
        <button
          onClick={onStart}
          className="px-8 py-4 bg-[var(--accent)] text-black font-semibold text-lg rounded-lg
                     hover:bg-[var(--accent-hover)] transition-all duration-200
                     hover:scale-105 active:scale-95"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}

function ProgressBar({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="w-full max-w-2xl mb-8">
      <div className="flex justify-between text-sm text-gray-400 mb-2">
        <span>Question {current + 1} of {total}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-[var(--card-border)] rounded-full overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function QuestionCard({
  question,
  questionIndex,
  onAnswer,
}: {
  question: (typeof questions)[0];
  questionIndex: number;
  onAnswer: (personality: Personality) => void;
}) {
  return (
    <div className="w-full max-w-2xl">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
        {question.question}
      </h2>
      <div className="grid gap-3">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer.personality)}
            className="flex items-center gap-4 p-4 bg-[var(--card-bg)] border border-[var(--card-border)]
                       rounded-lg text-left transition-all duration-200
                       hover:border-[var(--accent)] hover:bg-[var(--card-border)]
                       active:scale-[0.98]"
          >
            <span className="text-2xl">{answer.icon}</span>
            <span className="text-lg">{answer.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultCard({
  result,
  onRestart,
}: {
  result: PersonalityResult;
  onRestart: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="max-w-xl">
        <p className="text-[var(--accent)] font-semibold mb-2 text-lg">
          Your Coffee Personality
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{result.name}</h1>
        <p className="text-xl text-gray-400 mb-8 italic">&quot;{result.tagline}&quot;</p>

        {/* Placeholder image */}
        <div className="w-48 h-48 mx-auto mb-8 bg-[var(--card-bg)] border border-[var(--card-border)]
                        rounded-full flex items-center justify-center">
          <span className="text-6xl">☕</span>
        </div>

        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6 mb-8">
          <p className="text-[var(--accent)] font-semibold mb-1">Your Coffee</p>
          <p className="text-2xl font-bold mb-4">{result.coffee}</p>
          <p className="text-gray-400 leading-relaxed">{result.description}</p>
        </div>

        <button
          onClick={onRestart}
          className="px-8 py-4 border border-[var(--accent)] text-[var(--accent)] font-semibold
                     text-lg rounded-lg hover:bg-[var(--accent)] hover:text-black
                     transition-all duration-200"
        >
          Take Quiz Again
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [result, setResult] = useState<PersonalityResult | null>(null);

  const handleStart = () => {
    setQuizState("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  const handleAnswer = (personality: Personality) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const finalResult = calculateResult(newAnswers);
      setResult(finalResult);
      setQuizState("result");
    }
  };

  const handleRestart = () => {
    setQuizState("start");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {quizState === "start" && <StartScreen onStart={handleStart} />}

      {quizState === "quiz" && (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
          <ProgressBar current={currentQuestion} total={questions.length} />
          <QuestionCard
            question={questions[currentQuestion]}
            questionIndex={currentQuestion}
            onAnswer={handleAnswer}
          />
        </div>
      )}

      {quizState === "result" && result && (
        <ResultCard result={result} onRestart={handleRestart} />
      )}
    </main>
  );
}
