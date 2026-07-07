import jwt from "jsonwebtoken";

export const loginController = (req, res) => {

  const {
    email,
    password
  } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      error: "Faltan credenciales"
    });
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return res.status(500).json({
      error: "JWT no configurado"
    });
  }

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({
      error: "Credenciales inválidas"
    });
  }

  const token = jwt.sign(
    { email },
    jwtSecret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h"
    }
  );

  return res.status(200).json({
    token,
    type: "Bearer"
  });

};
