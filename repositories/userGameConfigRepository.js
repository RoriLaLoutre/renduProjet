import userGameConfigModel from "../models/userGameConfigModel.js"



export async function createUserGameConfig({ idConfig }) {
  try {
    const config = await userGameConfigModel.create({
      _id: idConfig,  // use uuid as _id
      screen_resolution: { height: 1080, width: 1920 },
      completion: "0%",
      dlc_aquired: [],
      luminosity: 50,
      daltonian_mode: false
    });

    return config;
  } catch (error) {
    console.error("Unable to create game config:", error);
    throw error;
  }
}

export async function getUserGameConfigById(id) {
    const config = await userGameConfigModel.findOne({ idConfig: id });
    return config || null;
}

export async function updateUserGameConfig(id, data) {
    return await userGameConfigModel.findOneAndUpdate(
        { idConfig: id },
        { $set: data },
    );
}

export async function deleteUserGameConfig(idConfig) {
  try {
    await userGameConfigModel.deleteOne({ _id: idConfig });
    return { message: "Game config deleted" };
  } catch (error) {
    console.error("Unable to delete game config:", error);
    throw error;
  }
}
