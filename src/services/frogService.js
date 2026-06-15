import Frog from "../models/Frog.js";

export async function getAllFrogs() {
  return await Frog.findAll();
}

export async function getFrogById(id) {
  return await Frog.findByPk(id);
}

export async function createFrog(data) {
  return await Frog.create(data);
}

export async function updateFrog(id, data) {
  const frog = await Frog.findByPk(id);

  if (!frog) {
    return null;
  }

  await frog.update(data);

  return frog;
}

export async function deleteFrog(id) {
  const frog = await Frog.findByPk(id);

  if (!frog) {
    return false;
  }

  await frog.destroy();

  return true;
}