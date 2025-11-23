import { getWorker } from "./workerManager.js";

export const processOCR = async (sessionId, imagePath) => {
  const worker = await getWorker(sessionId);

  console.log("Using image path:", imagePath);

  const { data } = await worker.recognize(imagePath);
  return data.text;
};
