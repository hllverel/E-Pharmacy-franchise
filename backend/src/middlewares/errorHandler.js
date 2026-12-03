import { isHttpError } from "http-errors";
import multer from "multer";

export const errorHandler = (err, req, res, _next) => {
  if (isHttpError(err)) {
    return res.status(err.status).json({ message: err.message });
  }

  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
};
