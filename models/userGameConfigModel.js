import mongoose from "mongoose";

// Schéma des DLC
const dlcSchema = new mongoose.Schema({
  dlc_name: {
    type: String,
    required: true,
  },
  dlc_completion: {
    type: String,
    required: true,
  },
}, { _id: false });

// Schéma principal avec _id = idConfig
const gameConfigSchema = new mongoose.Schema({
  _id: {        
    type: String,
    required: true,
  },
  screen_resolution: {
    height: {
      type: Number,
      required: true,
      default: 1080
    },
    width: {
      type: Number,
      required: true,
      default: 1920
    },
  },
  completion: {
    type: String,
    required: true,
    default: "0%"
  },
  dlc_aquired: {
    type: [dlcSchema],
    default: [],
  },
  luminosity: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
    default: 50
  },
  daltonian_mode: {
    type: Boolean,
    default: false,
    allownull: true
  },
}, { versionKey: false });

const GameConfigModel = mongoose.model("GameConfig", gameConfigSchema);

export default GameConfigModel;
