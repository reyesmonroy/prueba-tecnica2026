const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../data/tasks.json');

const validateStatus = (req, res, next) => {
  const { id } = req.params;
  const { status: newStatus } = req.body;

  if (!newStatus) return next();

  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    const tasks = JSON.parse(data);
    const currentTask = tasks.find(t => t.id == id);

    if (!currentTask) {
      return res.status(404).json({ message: "Tarea no encontrada para validar estado." });
    }

    const statusActual = currentTask.status.toLowerCase();
    const statusNuevo = newStatus.toLowerCase();

    if (statusActual === 'cancelled' && (statusNuevo === 'done' || statusNuevo === 'completed')) {
      return res.status(400).json({
        status: "error",
        message: `Transición no permitida: No se puede pasar una tarea de '${currentTask.status}' a '${newStatus}' directamente.`
      });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Error al validar la transición de estado." });
  }
};

module.exports = { validateStatus };