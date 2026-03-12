import Question from "../models/questionSchema.js";
import Result from "../models/resultSchema.js";

/* ===========================
   ADMIN AUTH
=========================== */
export const adminLogin = (req, res) => {
  const { password } = req.body;

  if (password === process.env.ADMIN_PASSWORD) {
    return res.json({ success: true });
  }

  return res.status(401).json({ success: false });
};

/* ===========================
   QUESTIONS (ADMIN + USER)
=========================== */

/** USER: get all questions */
export async function getQuestions(req, res) {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/** ADMIN: create questions */
export async function createQuestions(req, res) {
  try {
    const { questions } = req.body;

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ msg: "No questions provided" });
    }

    const saved = await Question.insertMany(questions);
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

/** ADMIN: delete single question */
export async function deleteQuestion(req, res) {
  try {
    const { id } = req.params;
    await Question.findByIdAndDelete(id);
    res.json({ msg: "Question deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/** ADMIN: delete all questions */
export async function dropQuestions(req, res) {
  try {
    await Question.deleteMany();
    res.json({ msg: "All questions deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/* ===========================
   RESULTS (USER)
=========================== */

/** get all results */
export async function getResult(req, res) {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/** store result */
export async function storeResult(req, res) {
  try {
    const { username, result, attempts, points, achived } = req.body;

    if (!username || !Array.isArray(result)) {
      return res.status(400).json({ msg: "Invalid data" });
    }

    await Result.create({
      username,
      result,
      attempts,
      points,
      achived,
    });

    res.json({ msg: "Result Saved Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

/** delete all results */
export async function dropResult(req, res) {
  try {
    await Result.deleteMany();
    res.json({ msg: "Results deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
