const adminAuthMiddleware = (req, res, next) => {
  const userRole = req.user.authClaims[1].role;
  if (userRole !== "user") {
    return res
      .status(400)
      .json({ success: false, message: "You don't have Admin permissions" });
  } else {
    next();
  }
};

export default adminAuthMiddleware;
