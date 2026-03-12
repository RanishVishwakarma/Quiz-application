import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Questions from "../components/Questions";
import {
  MoveNextQuestion,
  MovePrevQuestion,
  useFetchQestion,
} from "../hooks/FetchQuestion.js";

export default function Quiz() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // fetch questions
  const [{ isLoading, serverError }] = useFetchQestion();

  // safe destructuring
  const { queue = [], trace = 0 } = useSelector(
    (state) => state.questions || {}
  );

  function onNext() {
    if (trace < queue.length - 1) {
      dispatch(MoveNextQuestion());
    } else {
      navigate("/result");
    }
  }

  function onPrev() {
    if (trace > 0) {
      dispatch(MovePrevQuestion());
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-gray-200">
        Loading questions...
      </div>
    );
  }

  if (serverError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-red-300">
        {serverError}
      </div>
    );
  }

  if (!queue.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-gray-200">
        No questions loaded
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-primary to-secondary">
      <div className="w-full max-w-2xl space-y-6">

        <h1 className="text-4xl font-bold text-white text-center">
          Quiz Application
        </h1>

        <Questions />

        <div className="flex justify-between ">
          <button
            onClick={onPrev}
            disabled={trace === 0}
            className="px-6 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-secondary/60 text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <button
            onClick={onNext}
            className="px-6 py-2 rounded-xl bg-secondary  border border-white/50 hover:bg-white/10 text-white font-semibold transition shadow-md"
          >
            {trace === queue.length - 1 ? "Finish" : "Next"}
          </button>
        </div>

      </div>
    </div>
  );
}
