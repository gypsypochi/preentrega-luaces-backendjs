import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {

  const authorization = req.headers.authorization;
  const jwtSecret = process.env.JWT_SECRET;

  if (!authorization) {
    return res.status(401).json({
      error: "Falta token"
    });
  }

  const [type, token] = authorization.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      error: "Formato de token incorrecto"
    });
  }

  if (!jwtSecret) {
    return res.status(500).json({
      error: "JWT no configurado"
    });
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(403).json({
      error: "Token inválido o expirado"
    });
  }

};
