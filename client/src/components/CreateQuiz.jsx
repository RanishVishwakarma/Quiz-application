import { useEffect, useState } from "react";

export default function CreateQuiz() {
  const [questions, setQuestions] = useState([]);           // new (unsaved)
  const [savedQuestions, setSavedQuestions] = useState([]); // from DB
  const [reviewMode, setReviewMode] = useState(false);

  const BASE_URL = import.meta.env.VITE_SERVER_HOSTNAME;

  /* ======================
     FETCH SAVED QUESTIONS
  ======================= */
  async function fetchSavedQuestions() {
    const res = await fetch(`${BASE_URL}/api/questions`);
    const data = await res.json();
    setSavedQuestions(data);
  }

  useEffect(() => {
    fetchSavedQuestions();
  }, []);

  /* ======================
     ADD / REMOVE (LOCAL)
  ======================= */
  function addQuestion() {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", ""], answer: 0 },
    ]);
  }

  function removeLocalQuestion(index) {
    setQuestions(questions.filter((_, i) => i !== index));
  }

  /* ======================
     SAVE NEW QUESTIONS
  ======================= */
  async function save() {
    if (questions.length === 0) return;

    await fetch(`${BASE_URL}/api/questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questions }),
    });

    alert("Quiz saved successfully");
    setQuestions([]);
    setReviewMode(false);
    fetchSavedQuestions();
  }

  /* ======================
     DELETE SAVED QUESTION
  ======================= */
  async function deleteSavedQuestion(id) {
    const ok = window.confirm("Delete this question permanently?");
    if (!ok) return;

    await fetch(`${BASE_URL}/api/questions/${id}`, {
      method: "DELETE",
    });

    fetchSavedQuestions();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary px-4 py-10">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">
            Create Quiz (Admin)
          </h1>

          <button
            onClick={addQuestion}
            className="px-5 py-2 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20"
          >
            + Add Question
          </button>
        </div>

        {/* ======================
            SAVED QUESTIONS
        ======================= */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Saved Questions
          </h2>

          {savedQuestions.length === 0 && (
            <p className="text-gray-300 text-sm">
              No questions saved yet
            </p>
          )}

          {savedQuestions.map((q, i) => (
            <div
              key={q._id}
              className="bg-white/10 border border-white/20 rounded-xl p-4 flex justify-between items-start"
            >
              <div className="text-gray-200">
                <p className="font-medium">
                  {i + 1}. {q.question}
                </p>
                <ul className="text-sm list-disc list-inside">
                  {q.options.map((op, idx) => (
                    <li
                      key={idx}
                      className={
                        idx === q.answer ? "text-emerald-400" : ""
                      }
                    >
                      {op}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => deleteSavedQuestion(q._id)}
                className="text-red-400 hover:text-red-500 text-sm"
              >
                ❌ Delete
              </button>
            </div>
          ))}
        </div>

        {/* ======================
            NEW QUESTIONS (LOCAL)
        ======================= */}
        {questions.map((q, i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex justify-between items-center">
              <label className="text-gray-200">
                New Question {i + 1}
              </label>
              <button
                onClick={() => removeLocalQuestion(i)}
                className="text-red-400 text-sm"
              >
                Remove
              </button>
            </div>

            <textarea
              placeholder="Enter question"
              className="w-full rounded-xl bg-primary/40 text-white border border-white/30 px-4 py-3"
              onChange={(e) => (q.question = e.target.value)}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {q.options.map((_, j) => (
                <input
                  key={j}
                  placeholder={`Option ${j + 1}`}
                  className="rounded-xl bg-primary/40 text-white border border-white/30 px-4 py-2"
                  onChange={(e) => (q.options[j] = e.target.value)}
                />
              ))}
            </div>

            <select
              className="rounded-xl bg-primary/40 text-white border border-white/30 px-4 py-2"
              onChange={(e) => (q.answer = Number(e.target.value))}
            >
              <option value={0}>Option 1</option>
              <option value={1}>Option 2</option>
              <option value={2}>Option 3</option>
            </select>
          </div>
        ))}

        {/* ======================
            REVIEW & SAVE
        ======================= */}
        {questions.length > 0 && (
          <div className="flex justify-center gap-4 pt-6">
            {!reviewMode ? (
              <button
                onClick={() => setReviewMode(true)}
                className="px-8 py-3 rounded-xl bg-white/10 border border-white/20 text-white"
              >
                Final Review
              </button>
            ) : (
              <button
                onClick={save}
                className="px-10 py-3 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-semibold"
              >
                Confirm & Save
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
