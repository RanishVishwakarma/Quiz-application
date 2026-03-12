import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ResultTable from "./ResultTable";
import { useDispatch, useSelector } from "react-redux";
import {
  attempts_Number,
  earnPoints_Number,
  flagResult,
} from "../helper/helper.js";

/** redux actions */
import { resetAllAction } from "../redux/question_reducer.js";
import { resetResultAction } from "../redux/result_reducer.js";
import { usePublishResult } from "../hooks/setResult.js";

export default function Result() {
  const dispatch = useDispatch();
  const publishResult = usePublishResult();

  const {
    questions: { queue, answers },
    result: { result, userId },
  } = useSelector((state) => state);

  const totalPoints = queue.length * 10;
  const attempts = attempts_Number(result);
  const earnPoints = earnPoints_Number(result, answers, 10);
  const flag = flagResult(totalPoints, earnPoints);

  /** store user result */
  useEffect(() => {
    if (userId && result.length) {
      publishResult({
        result,
        username: userId,
        attempts,
        points: earnPoints,
        achived: flag ? "Passed" : "Failed",
      });
    }
  }, [userId, result, attempts, earnPoints, flag, publishResult]);

  function onRestart() {
    dispatch(resetAllAction());
    dispatch(resetResultAction());
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary px-4 py-10 text-white">
      
      <h1 className="text-3xl font-bold text-center mb-8 text-white">
        Quiz Application
      </h1>

      <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl space-y-4">
        
        <ResultRow label="Username" value={userId || "-"} />
        <ResultRow label="Total Quiz Points" value={totalPoints} />
        <ResultRow label="Total Questions" value={queue.length} />
        <ResultRow label="Total Attempts" value={attempts} />
        <ResultRow label="Total Earn Points" value={earnPoints} />

        <div className="flex justify-between items-center pt-2">
          <span className="text-gray-200">Quiz Result</span>
          <span
            className={`font-semibold ${
              flag ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {flag ? "Passed" : "Failed"}
          </span>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <Link
          to="/"
          onClick={onRestart}
          className="px-8 py-3 rounded-xl bg-secondary/10 hover:bg-secondary/90 text-white font-semibold transition shadow-md border border-white/50 hover:bg-white/10"
        >
          Restart Quiz
        </Link>
      </div>

      <div className="max-w-4xl mx-auto mt-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
        <ResultTable />
      </div>
    </div>
  );
}

/** reusable row */
function ResultRow({ label, value }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-200">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
