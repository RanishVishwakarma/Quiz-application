import { useRef } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { setUserIdAction } from "../redux/result_reducer.js";

export default function Main() {
  const inputRef = useRef(null);
  const dispatch = useDispatch();

  function startQuiz() {
    const username = inputRef.current?.value.trim();
    if (!username) return;

    dispatch(setUserIdAction(username));
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-primary to-secondary">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl space-y-6">
        
        <h1 className="text-3xl font-bold text-white text-center">
          Quiz Application
        </h1>

        <ol className="list-decimal list-inside space-y-2 text-gray-200 text-sm">
          <li>You will be asked 10 questions one after another.</li>
          <li>10 points are awarded for each correct answer.</li>
          <li>Each question has three options (choose one).</li>
          <li>You can review and change answers before finishing.</li>
          <li>Result will be shown at the end of the quiz.</li>
        </ol>

        <div className="space-y-2">
          <label htmlFor="username" className="block text-sm text-gray-200">
            Username
          </label>
          <input
            ref={inputRef}
            id="username"
            type="text"
            placeholder="Enter your username"
            className="w-full px-4 py-3 rounded-xl bg-primary/40 text-white placeholder-gray-300 outline-none border border-white/30 focus:ring-2 focus:ring-secondary"
            required
          />
        </div>

        <div className="flex justify-center">
          <Link
            to="/quiz"
            onClick={startQuiz}
            className="px-8 py-3 rounded-xl bg-secondary/40  hover:bg-white/10 text-white font-semibold transition shadow-md"
          >
            Start Quiz
          </Link>
        </div>

      </div>
    </div>
  );
}
