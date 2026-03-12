import { useDispatch, useSelector } from "react-redux";
import { updateResultAction } from "../redux/result_reducer.js";

export default function Questions() {
  const dispatch = useDispatch();

  const { trace = 0, queue = [] } = useSelector(
    (state) => state.questions || {}
  );
  const result = useSelector((state) => state.result.result || []);

  const question = queue[trace];
  const selected = result[trace];

  /** ✅ HARD GUARDS (prevents map crash) */
  if (
    !question ||
    !Array.isArray(question.options) ||
    question.options.length === 0
  ) {
    return (
      <div className="text-gray-200 text-center">
        Loading question...
      </div>
    );
  }

  function onSelect(i) {
    dispatch(updateResultAction({ trace, selected: i }));
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl">
      <h2 className="text-lg md:text-xl font-semibold text-white mb-6">
        {question.question}
      </h2>

      <ul className="space-y-4">
        {question.options.map((opt, i) => (
          <li
            key={i}
            onClick={() => onSelect(i)}
            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer border transition-all
              ${
                selected === i
                  ? "border-secondary bg-secondary/20"
                  : "border-white/20 hover:border-secondary/60 hover:bg-white/5"
              }`}
          >
            <input
              type="radio"
              checked={selected === i}
              readOnly
              className="accent-secondary"
            />
            <span className="text-gray-200">{opt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
