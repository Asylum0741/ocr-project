import { v4 as uuidv4 } from "uuid";

export const createSession = (req, res) => {
  res.json({ sessionId: uuidv4() });
};
