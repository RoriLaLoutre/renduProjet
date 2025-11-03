import { userService } from "../services/indexService.js";

// === Users ===

export async function createUser(req, res, next) {
  try {
    const { username, password, birthDate , role } = req.body;
    const user = await userService.createUser({ username, password, birthDate , role });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { username, password, birthDate , role } = req.body;
    const user = await userService.updateUser(id, { username, password, birthDate, role });
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;
    const result = await userService.deleteUser(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getAllUsers(req, res, next) {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
}

// === User ↔ Games ===

export async function addGameToUser(req, res, next) {
  try {
    const idUser = req.params.id || req.body.idUser;
    const { idGame } = req.body;
    const result = await userService.addGameToUser({ idUser, idGame });
    res.status(201).json(result);
  } catch (error) {
    console.error("Impossible d'ajouter un jeu à ce user", error);
    next(error);
  }
} 

export async function getUserGames(req, res, next) {
  try {
    const { id } = req.params;
    const games = await userService.getUserGames(id);
    res.status(200).json(games);
  } catch (error) {
    next(error);
  }
}

export async function removeGameFromUser(req, res, next) {
  try {
    const idUser = req.params.id;       // from URL
    const { idGame } = req.body;        // from body
    const result = await userService.removeGameFromUser({ idUser, idGame });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}