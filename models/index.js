import gameModel from "./gameModel.js";
import userModel from "./userModel.js";
import userGameModel from "./userGameModel.js";
const associate = () => {


  gameModel.belongsToMany(userModel, {
    through: userGameModel,
    foreignKey: "idGame",
    otherKey: "idUser",
    as: "user",
  });

  userModel.belongsToMany(gameModel, {
    through: userGameModel,
    foreignKey: "idUser",
    otherKey: "idGame",
    as: "game",
  });
};

export { associate };
