import gameModel from "./gameModel.js";
import userModel from "./userModel.js";
import userGameModel from "./userGameModel.js";
const associate = () => {


  gameModel.belongsToMany(userModel, {
    through: userGameModel,
    foreignKey: "id_game",
    as: "user",
  });

  userModel.belongsToMany(gameModel, {
    through: userGameModel,
    foreignKey: "id_user",
    as: "game",
  });
};

export { associate };
