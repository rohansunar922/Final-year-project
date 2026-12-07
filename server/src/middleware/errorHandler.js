export const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error";
  if (error.name === "CastError") { statusCode = 400; message = "Invalid record identifier"; }
  if (error.code === 11000) { statusCode = 409; message = `Duplicate value for ${Object.keys(error.keyValue || {}).join(", ")}`; }
  if (error.name === "ValidationError") { statusCode = 400; message = Object.values(error.errors).map((item) => item.message).join(", "); }
  res.status(statusCode).json({ success: false, error: message, ...(process.env.NODE_ENV !== "production" && { stack: error.stack }) });
};
