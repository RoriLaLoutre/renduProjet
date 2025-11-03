export function authorizeSelfOrAdmin(req, res, next) {
  const isAdmin = false
  const userIdFromToken = req.user.id;       // extracted from JWT
  const userIdFromParams = req.params.id;    // from URL

  const userRoleFromParam = req.params.role
  if(userRoleFromParam == "admin"){
    isAdmin = true
  }

  if (userIdFromToken !== userIdFromParams && !isAdmin) {
    return res.status(403).json({ error: "Accès interdit" });
  }

  next();
}