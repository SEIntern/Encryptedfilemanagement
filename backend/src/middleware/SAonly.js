export default function SAonly(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized: No user found" });
  }

  if (req.user.role !== "super_admin") {
    return res.status(403).json({ message: "Access denied: SuperAdmin only" });
  }

  next();
}
