import { createWorker } from "tesseract.js";

const workers = new Map();

export const getWorker = async (sessionId) => {
  if (workers.has(sessionId)) return workers.get(sessionId);

  const worker = await createWorker({
    logger: (m) => console.log(m),
  });

  // DON’T CALL worker.load() – Deprecated in v5

  await worker.setParameters({
    tessedit_char_whitelist:
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@.-+ ",
  });

  workers.set(sessionId, worker);
  return worker;
};

export const terminateWorker = async (sessionId) => {
  const worker = workers.get(sessionId);
  if (worker) {
    await worker.terminate();
    workers.delete(sessionId);
  }
};
