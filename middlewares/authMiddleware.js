import jwt from "jsonwebtoken";
import { UserError } from "../errors/index.error.js";

export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new UserError.UnauthorizedError("Token manquant ou invalide");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    throw new UserError.UnauthorizedError("Token invalide ou expiré");
  }
}

export function authorizeAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Accès réservé aux administrateurs" });
  }
  next();
}

export function authorizeSelfOrAdmin(req, res, next) {
  const userIdFromToken = req.user.userId;
  const userRoleFromToken = req.user.role;

  // Get user ID either from params or from body (for /games route)
  const userIdFromRequest = req.params.id || req.body.idUser;

  const isAdmin = userRoleFromToken === "admin";

  if (!isAdmin && userIdFromToken !== userIdFromRequest) {
    return res.status(403).json({ error: "Accès interdit" });
  }

  next();
}