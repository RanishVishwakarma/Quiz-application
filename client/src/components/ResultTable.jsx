import { useSelector } from "react-redux";

export default function ResultTable() {
  const {
    questions: { queue = [], answers = [] } = {},
    result: { result = [] } = {},
  } = useSelector((state) => state || {});

  if (!Array.isArray(queue) || queue.length === 0) {
    return (
      <div className="text-gray-200 text-center">
        No result data available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-white/10 border-b border-white/20">
            <th className="px-4 py-3 text-left text-gray-200">#</th>
            <th className="px-4 py-3 text-left text-gray-200">Question</th>
            <th className="px-4 py-3 text-left text-gray-200">Correct</th>
            <th className="px-4 py-3 text-left text-gray-200">Your Answer</th>
            <th className="px-4 py-3 text-left text-gray-200">Status</th>
          </tr>
        </thead>

        <tbody>
          {queue.map((q, index) => {
            /** HARD GUARDS */
            if (
              !q ||
              !Array.isArray(q.options) ||
              q.options.length === 0
            ) {
              return null;
            }

            const correctIndex =
              typeof answers[index] === "number"
                ? answers[index]
                : null;

            const userIndex =
              typeof result[index] === "number"
                ? result[index]
                : null;

            const isCorrect =
              correctIndex !== null &&
              userIndex !== null &&
              correctIndex === userIndex;

            return (
              <tr
                key={index}
                className="border-b border-white/10 hover:bg-white/5 transition"
              >
                <td className="px-4 py-3 text-gray-200">
                  {index + 1}
                </td>

                <td className="px-4 py-3 text-gray-200">
                  {q.question}
                </td>

                <td className="px-4 py-3 text-emerald-400">
                  {correctIndex !== null
                    ? q.options[correctIndex]
                    : "-"}
                </td>

                <td
                  className={`px-4 py-3 ${
                    isCorrect
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {userIndex !== null
                    ? q.options[userIndex]
                    : "Not Answered"}
                </td>

                <td
                  className={`px-4 py-3 font-semibold ${
                    isCorrect
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {userIndex === null
                    ? "Skipped"
                    : isCorrect
                    ? "Correct"
                    : "Wrong"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
