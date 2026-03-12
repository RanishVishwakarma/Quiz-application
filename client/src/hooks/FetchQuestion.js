import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getServerData } from "../helper/helper.js";
import * as Action from "../redux/question_reducer.js";

/** fetch questions from MongoDB backend */
export const useFetchQestion = () => {
  const dispatch = useDispatch();

  const [state, setState] = useState({
    isLoading: false,
    serverError: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchQuestions() {
      setState({ isLoading: true, serverError: null });

      try {
        const data = await getServerData(
          `${import.meta.env.VITE_SERVER_HOSTNAME}/api/questions`
        );

        if (!Array.isArray(data) || !data.length) {
          throw new Error("No questions found in database");
        }

        /** extract questions & answers */
        const questions = data.map((q) => ({
          question: q.question,
          options: q.options,
        }));

        const answers = data.map((q) => q.answer);

        if (!isMounted) return;

        dispatch(
          Action.startExamAction({
            question: questions,
            answers: answers,
          })
        );

        setState({ isLoading: false, serverError: null });
      } catch (error) {
        if (!isMounted) return;

        setState({
          isLoading: false,
          serverError: error.message,
        });
      }
    }

    fetchQuestions();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return [state];
};

/** navigation actions */
export const MoveNextQuestion = () => (dispatch) => {
  dispatch(Action.moveNextAction());
};

export const MovePrevQuestion = () => (dispatch) => {
  dispatch(Action.movePrevAction());
};
