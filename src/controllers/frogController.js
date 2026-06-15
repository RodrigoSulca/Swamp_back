import * as frogService from "../services/frogService.js";

export async function getAll(req, res) {
  try {
    const frogs = await frogService.getAllFrogs();

    res.json(frogs);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

export async function getById(req, res) {
  try {
    const frog = await frogService.getFrogById(req.params.id);

    if (!frog) {
      return res.status(404).json({
        message: "Sapo no encontrado"
      });
    }

    res.json(frog);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

export async function create(req, res) {
  try {
    const { name } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({
        message: "El nombre es obligatorio"
      });
    }

    const frog = await frogService.createFrog({
      name
    });

    res.status(201).json(frog);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

export async function update(req, res) {
  try {
    const frog = await frogService.updateFrog(
      req.params.id,
      req.body
    );

    if (!frog) {
      return res.status(404).json({
        message: "Sapo no encontrado"
      });
    }

    res.json(frog);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

export async function remove(req, res) {
  try {
    const deleted = await frogService.deleteFrog(
      req.params.id
    );

    if (!deleted) {
      return res.status(404).json({
        message: "Sapo no encontrado"
      });
    }

    res.status(204).send();

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}