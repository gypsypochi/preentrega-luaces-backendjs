export const healthController = (req, res) => {

  return res.json({
    status: "ok",
    message: "Servidor funcionando"
  });

};

export const notFoundController = (req, res) => {

  return res.status(404).json({
    error: "Ruta no encontrada"
  });

};
