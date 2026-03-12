import { useCallback } from "react";
import { postServerData } from "../helper/helper.js";
import * as Action from "../redux/result_reducer.js";

/** push selected answer */
export const PushAnswer = (result) => async (dispatch) => {
  try {
    dispatch(Action.pushResultAction(result));
  } catch (error) {
    console.error(error);
  }
};

/** update answer by index */
export const updateResult = (index) => async (dispatch) => {
  try {
    dispatch(Action.updateResultAction(index));
  } catch (error) {
    console.error(error);
  }
};

/** publish result (called ONCE from component) */
export function usePublishResult() {
  return useCallback(async (resultData) => {
    try {
      await postServerData(
        `${import.meta.env.VITE_SERVER_HOSTNAME}/api/result`,
        resultData
      );
    } catch (error) {
      console.error("Failed to publish result:", error.message);
    }
  }, []);
}
