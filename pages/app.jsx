import React, { useMemo, useState } from "react";

export default function App() {
  const [locale, setLocale] = useState("en");
  const t = (en, zh) => (locale === "en" ? en : zh);

  // User-friendly settings
  const [dark, setDark] = useState(false);
  const [textScale, setTextScale] = useState(1);

  // Tabs
  const [tab, setTab] = useState("learn"); // "learn" | "practice" | "review"

  // Topics
  const topics = [
    {
      id: "subject-change",
      name: { en: "Subject Change", zh: "變更主項" },
      blurb: {
        en: "Rearrange formulas to make a specified variable the subject.",
        zh: "把公式改寫，使指定變量成為主項。",
      },
      concepts: {
        en: [
          "Inverse operations: add/subtract, multiply/divide, power/root.",
          "Preserve equivalence by applying the same step to both sides.",
          "Watch out for restrictions (e.g., variable not zero when dividing).",
        ],
        zh: [
          "逆運算：加/減、乘/除、次方/開方。",
          "兩邊同時進行相同操作以保持等價。",
          "留意條件限制（如除法時變量不可為 0）。",
        ],
      },
      formulas: {
        en: [
          "If y = ax + b  ⇒  x = (y − b)/a (a ≠ 0)",
          "If A = πr^2  ⇒  r = √(A/π)",
          "If v = u + at  ⇒  t = (v − u)/a (a ≠ 0)",
        ],
        zh: [
          "若 y = ax + b  ⇒  x = (y − b)/a（a ≠ 0）",
          "若 A = πr^2  ⇒  r = √(A/π)",
          "若 v = u + at  ⇒  t = (v − u)/a（a ≠ 0）",
        ],
      },
    },
    {
      id: "factorization",
      name: { en: "Factorization", zh: "因式分解" },
      blurb: {
        en: "Break expressions into products: common factor, patterns, grouping.",
        zh: "把代數式拆成因式乘積：公因式、恆等式、分組等。",
      },
      concepts: {
        en: [
          "Take out the greatest common factor (GCF) first.",
          "Special products: a^2 − b^2, (a ± b)^2, ax^2 + bx + c.",
          "Complete the square for quadratics when needed.",
        ],
        zh: [
          "先提出最大公因式（GCF）。",
          "恆等式：a^2 − b^2、(a ± b)^2、ax^2 + bx + c。",
          "必要時對二次式配方法。",
        ],
      },
      formulas: {
        en: [
          "a^2 − b^2 = (a − b)(a + b)",
          "x^2 + (p)x + q = (x + m)(x + n) when m + n = p, mn = q",
          "ax^2 + bx + c = a(x − r1)(x − r2) if roots r1, r2 exist",
        ],
        zh: [
          "a^2 − b^2 = (a − b)(a + b)",
          "x^2 + (p)x + q = (x + m)(x + n) 當 m + n = p，mn = q",
          "ax^2 + bx + c = a(x − r1)(x − r2)（若有實根）",
        ],
      },
    },
    {
      id: "linear-equations",
      name: { en: "Linear Equations", zh: "一次方程" },
      blurb: {
        en: "Solve ax + b = c, word problems, and systems of two equations.",
        zh: "解 ax + b = c、文字題，以及二元一次方程組。",
      },
      concepts: {
        en: ["Balance method", "Word problem translation", "Check solutions"],
        zh: ["平衡法", "把文字題轉為方程", "檢查答案"],
      },
      formulas: { en: ["ax + b = c ⇒ x = (c − b)/a"], zh: ["ax + b = c ⇒ x = (c − b)/a"] },
    },
    {
      id: "quadratics",
      name: { en: "Quadratics", zh: "二次方程" },
      blurb: {
        en: "Factor, complete the square, or use quadratic formula.",
        zh: "因式分解、配方法或二次方程公式。",
      },
      concepts: {
        en: [
          "Discriminant Δ = b^2 − 4ac",
          "Vertex form via completing the square",
          "Sum/product of roots",
        ],
        zh: ["判別式 Δ = b^2 − 4ac", "頂點式（配方法）", "根的和/積"],
      },
      formulas: {
        en: ["x = [−b ± √(b^2 − 4ac)]/(2a)", "x^2 + px + q = 0 ⇒ roots sum = −p, product = q"],
        zh: ["x = [−b ± √(b^2 − 4ac)]/(2a)", "x^2 + px + q = 0 ⇒ 根和 = −p，根積 = q"],
      },
    },
  ];

  // Questions
  const qs = [
    { id: "sc1", topicId: "subject-change", difficulty: 1, stem: { en: "Make x the subject: y = 3x + 5", zh: "把 x 作為主項：y = 3x + 5" }, options: { en: ["x = (y − 5)/3", "x = 3y + 5", "x = (y + 5)/3", "x = 3(y − 5)"], zh: ["x = (y − 5)/3", "x = 3y + 5", "x = (y + 5)/3", "x = 3(y − 5)"] }, answerIndex: 0, explanation: { en: "Subtract 5 both sides, then divide by 3.", zh: "兩邊同減 5，再除以 3。" } },
    { id: "sc2", topicId: "subject-change", difficulty: 2, stem: { en: "Make t the subject: v = u + at (a ≠ 0)", zh: "把 t 作為主項：v = u + at（a ≠ 0）" }, options: { en: ["t = (v − u)/a", "t = a(v − u)", "t = v/(u + a)", "t = u/(v − a)"], zh: ["t = (v − u)/a", "t = a(v − u)", "t = v/(u + a)", "t = u/(v − a)"] }, answerIndex: 0, explanation: { en: "Subtract u, then divide by a.", zh: "先兩邊同減 u，再除以 a。" } },
    { id: "sc3", topicId: "subject-change", difficulty: 3, stem: { en: "Make r the subject: A = πr^2", zh: "把 r 作為主項：A = πr^2" }, options: { en: ["r = √(A/π)", "r = Aπ^2", "r = A/(2π)", "r = √(π/A)"], zh: ["r = √(A/π)", "r = Aπ^2", "r = A/(2π)", "r = √(π/A)"] }, answerIndex: 0, explanation: { en: "Divide by π, then square root.", zh: "先除以 π，再開平方。" } },
    { id: "f1", topicId: "factorization", difficulty: 1, stem: { en: "Factorize: x^2 − 9", zh: "因式分解：x^2 − 9" }, options: { en: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)^2", "x(x − 9)"], zh: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)^2", "x(x − 9)"] }, answerIndex: 0, explanation: { en: "Difference of squares.", zh: "平方差公式。" } },
    { id: "f2", topicId: "factorization", difficulty: 2, stem: { en: "Factorize: 2x^2 + 7x + 3", zh: "因式分解：2x^2 + 7x + 3" }, options: { en: ["(2x + 1)(x + 3)", "(2x + 3)(x + 1)", "(x + 1)(x + 3)", "(2x − 1)(x + 3)"], zh: ["(2x + 1)(x + 3)", "(2x + 3)(x + 1)", "(x + 1)(x + 3)", "(2x − 1)(x + 3)"] }, answerIndex: 0, explanation: { en: "Check by expansion.", zh: "驗算展開。" } },
    { id: "f3", topicId: "factorization", difficulty: 3, stem: { en: "Factorize by grouping: ax + ay + bx + by", zh: "以分組法因式分解：ax + ay + bx + by" }, options: { en: ["(a + b)(x + y)", "(a − b)(x − y)", "(ax + by)(a + b)", "(x + y)(ab)"], zh: ["(a + b)(x + y)", "(a − b)(x − y)", "(ax + by)(a + b)", "(x + y)(ab)"] }, answerIndex: 0, explanation: { en: "Group to a(x + y) + b(x + y).", zh: "分組：a(x + y) + b(x + y)。" } },
    { id: "le1", topicId: "linear-equations", difficulty: 1, stem: { en: "Solve for x: 4x + 5 = 17", zh: "解 x：4x + 5 = 17" }, options: { en: ["3", "−3", "2", "4"], zh: ["3", "−3", "2", "4"] }, answerIndex: 0, explanation: { en: "4x = 12 ⇒ x = 3.", zh: "4x = 12 ⇒ x = 3。" } },
    { id: "le2", topicId: "linear-equations", difficulty: 2, stem: { en: "Solve: 3(x − 2) = 2(x + 1)", zh: "解：3(x − 2) = 2(x + 1)" }, options: { en: ["x = 8", "x = 7", "x = 4", "x = −4"], zh: ["x = 8", "x = 7", "x = 4", "x = −4"] }, answerIndex: 2, explanation: { en: "3x − 6 = 2x + 2 ⇒ x = 8.", zh: "3x − 6 = 2x + 2 ⇒ x = 8。" } },
    { id: "q1", topicId: "quadratics", difficulty: 2, stem: { en: "Solve: x^2 − 5x + 6 = 0", zh: "解：x^2 − 5x + 6 = 0" }, options: { en: ["x = 2 or 3", "x = −2 or −3", "x = 1 or 6", "No real roots"], zh: ["x = 2 或 3", "x = −2 或 −3", "x = 1 或 6", "無實根"] }, answerIndex: 0, explanation: { en: "Factor to (x − 2)(x − 3).", zh: "因式分解 (x − 2)(x − 3)。" } },
    { id: "q2", topicId: "quadratics", difficulty: 3, stem: { en: "Discriminant of 2x^2 + 3x + 5 = 0 is:", zh: "2x^2 + 3x + 5 = 0 的判別式為：" }, options: { en: ["9 − 40", "9 + 40", "3^2 − 2·2·5", "b^2 − 4ac = 9 − 40"], zh: ["9 − 40", "9 + 40", "3^2 − 2·2·5", "b^2 − 4ac = 9 − 40"] }, answerIndex: 3, explanation: { en: "Δ = 9 − 40 = −31.", zh: "Δ = 9 − 40 = −31。" } },
  ];

  const topicMap = useMemo(() => new Map(topics.map((t) => [t.id, t])), []);
  const qsByTopic = useMemo(() => {
    const m = new Map();
    topics.forEach((tp) => m.set(tp.id, qs.filter((q) => q.topicId === tp.id)));
    return m;
  }, []);

  const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);
  const selectedTopic = topicMap.get(selectedTopicId);

  const [stats, setStats] = useState(() => {
    const init = {};
    topics.forEach((t) => (init[t.id] = { rating: 2, correct: 0, total: 0, history: [] }));
    return init;
  });

  const [currentQ, setCurrentQ] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [showExplain, setShowExplain] = useState(false);

  const startOrNext = () => {
    const s = stats[selectedTopicId];
    const pool = (qsByTopic.get(selectedTopicId) || []).filter((q) => q.difficulty === s.rating);
    const from = pool.length ? pool : (qsByTopic.get(selectedTopicId) || []);
    const next = from[Math.floor(Math.random() * from.length)] || null;
    setCurrentQ(next);
    setSelectedIdx(null);
    setShowExplain(false);
  };

  const submit = (idx) => {
    if (!currentQ) return;
    setSelectedIdx(idx);
    setShowExplain(true);
    const correct = idx === currentQ.answerIndex;
    setStats((prev) => {
      const s = { ...prev[selectedTopicId] };
      s.total += 1;
      if (correct) s.correct += 1;
      s.rating = Math.min(5, Math.max(1, s.rating + (correct ? 1 : -1)));
      s.history = [{ qid: currentQ.id, correct }, ...s.history].slice(0, 30);
      return { ...prev, [selectedTopicId]: s };
    });
  };

  const resetTopic = () => {
    setStats((prev) => ({ ...prev, [selectedTopicId]: { rating: 2, correct: 0, total: 0, history: [] } }));
    setCurrentQ(null);
    setSelectedIdx(null);
    setShowExplain(false);
  };

  return (
    <div className={dark ? "dark" : ""} style={{ fontSize: `${textScale}rem` }}>
      <div className="min-h-screen bg-gray-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition">
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur border-b border-neutral-200 dark:border-neutral-800">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold tracking-tight">Algebra Trainer</div>
              <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">MVP</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 p-1">
                <button onClick={() => setLocale("en")} className={`px-3 py-1 text-sm rounded-lg ${locale === "en" ? "bg-white dark:bg-neutral-900 shadow" : "opacity-70"}`}>EN</button>
                <button onClick={() => setLocale("zh")} className={`px-3 py-1 text-sm rounded-lg ${locale === "zh" ? "bg-white dark:bg-neutral-900 shadow" : "opacity-70"}`}>繁</button>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 px-3 py-1">
                <label className="text-xs mr-2">{t("Text size", "字體大小")}</label>
                <input aria-label={t("Text size", "字體大小")} type="range" min={0.9} max={1.3} step={0.05} value={textScale} onChange={(e)=> setTextScale(parseFloat(e.target.value))} className="accent-neutral-600"/>
                <button onClick={() => setDark(!dark)} className="ml-2 text-xs px-2 py-1 rounded-lg border bg-white dark:bg-neutral-900">{dark ? t("Light", "淺色") : t("Dark", "深色")}</button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-[260px_1fr] gap-6">
          <aside className="space-y-3">
            <div className="text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 mb-1">{t("Topics", "主題")}</div>
            <div className="space-y-2">
              {topics.map((tp) => (
                <button
                  key={tp.id}
                  onClick={() => { setSelectedTopicId(tp.id); setCurrentQ(null); setSelectedIdx(null); setShowExplain(false); }}
                  className={`w-full text-left p-3 rounded-2xl border transition ${selectedTopicId === tp.id ? "bg-neutral-50 dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700" : "bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800"}`}
                >
                  <div className="font-medium">{tp.name[locale]}</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">{tp.blurb[locale]}</div>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl border bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800">
              <div className="text-sm font-semibold mb-2">{t("Progress", "進度")}</div>
              <div className="text-sm text-neutral-700 dark:text-neutral-300">
                <div className="flex justify-between"><span>{t("Difficulty", "難度")}</span><span>{stats[selectedTopicId].rating}/5</span></div>
                <div className="flex justify-between"><span>{t("Accuracy", "正確率")}</span><span>{stats[selectedTopicId].total ? Math.round((stats[selectedTopicId].correct / stats[selectedTopicId].total) * 100) : 0}%</span></div>
                <div className="flex justify-between"><span>{t("Answered", "已作答")}</span><span>{stats[selectedTopicId].total}</span></div>
              </div>
              <button onClick={resetTopic} className="mt-3 w-full text-sm px-3 py-2 rounded-xl border bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700">{t("Reset topic", "重設主題")}</button>
            </div>
          </aside>

          <section>
            <div className="flex gap-2 mb-4">
              {[{ id: "learn", en: "Learn", zh: "學習" }, { id: "practice", en: "Practice", zh: "練習" }, { id: "review", en: "Review", zh: "複習" }].map((tb) => (
                <button key={tb.id} onClick={() => setTab(tb.id)} className={`px-4 py-2 rounded-xl border text-sm ${tab === tb.id ? "bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700" : "bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800"}`}>{t(tb.en, tb.zh)}</button>
              ))}
            </div>

            {tab === "learn" && (
              <div className="space-y-5">
                <div className="p-5 rounded-2xl border bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 shadow-sm">
                  <div className="text-lg font-semibold mb-1">{selectedTopic.name[locale]}</div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">{selectedTopic.blurb[locale]}</div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm font-semibold mb-1">{t("Key Concepts", "重點概念")}</div>
                      <ul className="list-disc pl-5 text-sm space-y-1">
                        {selectedTopic.concepts[locale].map((c, i) => (<li key={i}>{c}</li>))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-1">{t("Formulas", "公式")}</div>
                      <ul className="list-disc pl-5 text-sm space-y-1">
                        {selectedTopic.formulas[locale].map((f, i) => (<li key={i} className="font-mono">{f}</li>))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="p-5 rounded-2xl border bg-neutral-50 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <div className="font-semibold">{t("Try a quick question", "試做一題")}</div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">{t("We’ll adapt the difficulty as you go.", "之後會按你的表現調整難度。")}</div>
                    </div>
                    <button onClick={() => { setTab("practice"); startOrNext(); }} className="px-4 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90 shadow">{t("Start Practice", "開始練習")}</button>
                  </div>
                </div>
              </div>
            )}

            {tab === "practice" && (
              <div className="space-y-4">
                {!currentQ ? (
                  <div className="p-6 rounded-2xl border bg-white dark:bg-neutral-900 text-center border-neutral-200 dark:border-neutral-800">
                    <div className="mb-2 font-semibold">{t("Practice –", "練習 –")}<span className="ml-1 text-neutral-700 dark:text-neutral-300">{selectedTopic.name[locale]}</span></div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">{t("Current difficulty", "目前難度")} {stats[selectedTopicId].rating}/5</div>
                    <button onClick={startOrNext} className="px-4 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90 shadow">{t("Get Question", "取得題目")}</button>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl border bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">{t("Difficulty", "難度")} {currentQ.difficulty}/5</div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">{t("Topic", "主題")}: {topicMap.get(currentQ.topicId)?.name[locale]}</div>
                    </div>
                    <div className="text-base md:text-lg font-medium mb-3">{currentQ.stem[locale]}</div>
                    <div className="grid gap-2">
                      {currentQ.options[locale].map((opt, i) => {
                        const isSelected = selectedIdx === i;
                        const isCorrect = showExplain && i === currentQ.answerIndex;
                        const isWrong = showExplain && isSelected && !isCorrect;
                        return (
                          <button key={i} disabled={showExplain} onClick={() => submit(i)} className={`text-left w-full p-3 rounded-xl border transition ${isCorrect ? "border-emerald-300 bg-emerald-50" : isWrong ? "border-rose-300 bg-rose-50" : "bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800"}`}>
                            <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {showExplain && (
                      <div className="mt-4 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800">
                        <div className="font-semibold mb-1">{selectedIdx === currentQ.answerIndex ? t("Correct!", "正確！") : t("Not quite.", "未完全正確。")}</div>
                        <div className="text-sm text-neutral-700 dark:text-neutral-300">{currentQ.explanation[locale]}</div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="text-xs text-neutral-600 dark:text-neutral-400">{t("Your rating is now", "目前難度評級")} {stats[selectedTopicId].rating}/5</div>
                          <button onClick={startOrNext} className="px-4 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-90 shadow">{t("Next", "下一題")}</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {tab === "review" && (
              <div className="space-y-3">
                <div className="p-5 rounded-2xl border bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800">
                  <div className="font-semibold mb-2">{t("Recent answers", "最近作答")}</div>
                  {stats[selectedTopicId].history.length === 0 ? (
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">{t("No attempts yet.", "暫無記錄。")}</div>
                  ) : (
                    <ul className="text-sm divide-y divide-neutral-200 dark:divide-neutral-800">
                      {stats[selectedTopicId].history.map((h, i) => {
                        const q = qs.find((x) => x.id === h.qid);
                        return (
                          <li key={i} className="py-2 flex items-center justify-between">
                            <div>
                              <div className="font-medium">{q.stem[locale]}</div>
                              <div className="text-xs text-neutral-500 dark:text-neutral-400">{t("Topic", "主題")}: {topicMap.get(q.topicId)?.name[locale]} • {t("Difficulty", "難度")} {q.difficulty}/5</div>
                            </div>
                            <div className={`text-xs px-2 py-1 rounded-full border ${h.correct ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-rose-50 border-rose-200 text-rose-700"}`}>{h.correct ? t("Correct", "正確") : t("Wrong", "錯誤")}</div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                <div className="p-5 rounded-2xl border bg-neutral-50 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800">
                  <div className="font-semibold">{t("Tip", "小貼士")}</div>
                  <div className="text-sm text-neutral-700 dark:text-neutral-300">{t("Use Learn → Practice cycles. When accuracy ≥ 85% at difficulty 4–5, you’re exam-ready for this topic.", "先學習再練習；當難度 4–5 的正確率達到 85% 或以上，即可視為此主題的應試水平。")}</div>
                </div>
              </div>
            )}
          </section>
        </main>

        <footer className="max-w-6xl mx-auto px-4 pb-10 pt-4 text-xs text-neutral-500 dark:text-neutral-400">
          © {new Date().getFullYear()} Algebra Trainer • {t("Prototype for HKDSE students", "HKDSE 學生原型")}
        </footer>
      </div>
    </div>
  );
}
