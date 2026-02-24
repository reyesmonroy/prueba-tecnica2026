const validateTask = (req, res, next) => {
  console.log(req.body);
  const { title, due_date } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string') {
    errors.push("El título es obligatorio y debe ser un texto.");
  } else if (title.trim().length < 3 || title.trim().length > 80) {
    errors.push("El título debe tener entre 3 y 80 caracteres.");
  }

  if (!due_date) {
    errors.push("La fecha de vencimiento (due_date) es obligatoria.");
  } else {
    const dateInput = new Date(due_date);
    const today = new Date();
    
    today.setHours(0, 0, 0, 0);

    if (isNaN(dateInput.getTime())) {
      errors.push("La fecha proporcionada no es válida.");
    } else if (dateInput < today) {
      errors.push("La fecha de vencimiento no puede ser anterior a hoy.");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      status: "error", 
      message: "Validación fallida", 
      errors 
    });
  }

  next();
};

module.exports = { validateTask };