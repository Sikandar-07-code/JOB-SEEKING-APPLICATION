export const sendToken = (user, statusCode, res, message) => {
  // Debug logs (optional, can remove in production)
  console.log("User object:", user);
  console.log("JWT function exists:", typeof user.getJWTToken === "function");

  // Generate token from model method
  const token = user.getJWTToken();

  // Cookie options
  const options = {
    expires: new Date(Date.now() + 3600000), // 1 hour
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // true only in production (HTTPS)
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  };

  // Send cookie
  res
    .status(statusCode)
    .cookie("token", token, options)
    .json({
      success: true,
      message,
      token,
    });
};
