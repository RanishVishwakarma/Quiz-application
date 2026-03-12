import axios from "axios";

/** count attempts */
export function attempts_Number(result) {
  return result.filter((r) => r !== undefined).length;
}

/** calculate earned points */
export function earnPoints_Number(result, answers, point) {
  return result
    .map((element, i) => answers[i] === element)
    .filter(Boolean)
    .map(() => point)
    .reduce((prev, curr) => prev + curr, 0);
}

/** pass/fail flag */
export function flagResult(totalPoints, earnPoints) {
  return earnPoints >= totalPoints * 0.5;
}

/** GET server data */
export async function getServerData(url, callback) {
  try {
    const { data } = await axios.get(url);
    return callback ? callback(data) : data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch server data"
    );
  }
}

/** POST server data */
export async function postServerData(url, result, callback) {
  try {
    const { data } = await axios.post(url, result);
    return callback ? callback(data) : data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to post server data"
    );
  }
}
