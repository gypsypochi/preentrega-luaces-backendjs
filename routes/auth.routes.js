import { Router } from "express";

const router = Router();

router.post("/login", (req, res) => {

  res.status(200).json({
    message: "Ruta preparada para autenticación"
  });

});

export default router;
