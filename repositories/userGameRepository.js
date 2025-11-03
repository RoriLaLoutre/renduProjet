import userGameModel from "../models/userGameModel.js"
import userModel from "../models/userModel.js";
import gameModel from "../models/gameModel.js";
import { v4 as uuidv4 } from "uuid";
import {createUserGameConfig , deleteUserGameConfig} from "../repositories/userGameConfigRepository.js";



export async function addGameToUser({ idUser, idGame }) {
  const idConfig = uuidv4();

  try {
    const userGame = await userGameModel.create({
      idConfig: idConfig, // store uuid
      idUser: idUser,
      idGame: idGame,
    });

    await createUserGameConfig({ idConfig }); // create corresponding config

    return userGame;
  } catch (error) {
    console.error("Unable to add game + config:", error);
    throw error;
  }
}

export async function getUserGames(idUser) {
  return await gameModel.findAll({
    include: {
      model: userModel,
      as: "user", // 👈 correspond exactement à l'association dans models/index.js
      through: { attributes: [] },
      where: { user_id: idUser }, // 👈 le bon nom de colonne dans userModel
      attributes: [],
    },
  });
}

export async function removeGameFromUser({ idUser, idGame }) {
  try {
    const link = await userGameModel.findOne({ where: { idUser : idUser, idGame : idGame} });
    if (!link) {
      throw new Error("Ce jeu n'est pas associé à cet utilisateur");
    }

    const { idConfig } = link;

    await deleteUserGameConfig(idConfig);

    await userGameModel.destroy({ where: { idUser:idUser, idGame: idGame } });

    return { message: "Jeu retiré avec succès" };
  } catch (error) {
    console.error("Impossible de retirer le jeu et la config du jeu:", error);
    throw error;
  }
}