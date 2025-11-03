import { sequelize } from "./config/db.js";
import mongoose from 'mongoose';
import express from "express";
import { mongoUri } from "./config/mongo.js";
import userRoutes from "./routes/userRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userGameConfigRoutes from "./routes/userGameConfigRoutes.js"; // ← nouvelle route
import { errorHandler } from "./middlewares/errorMiddleware.js";
import { seedAdmin } from "./seed/seedAdmin.js";
import { seedGames } from "./seed/seedGames.js";
import { associate } from "./models/index.js";
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swaggerConfig.js';
import 'dotenv/config';


console.log('MongoDB URI:', mongoUri); // ← Ajoutez cette ligne


try {
associate();
await sequelize.sync({ alter: true });;
  console.log('Connection to postgreDB has been established successfully.');
  await seedAdmin();
  await seedGames();
} catch (error) {
  console.error('Unable to connect to the database:', error);
}



try {
  await mongoose.connect(mongoUri);
  console.log('Connection to MongoDB has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use("/api/users", userRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/config", userGameConfigRoutes);

app.use(errorHandler);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log('Swagger docs available at http://localhost:3000/api-docs');
});
