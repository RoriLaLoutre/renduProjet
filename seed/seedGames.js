
import 'dotenv/config';
import { sequelize } from '../config/db.js';
import { createGame, getAllGames } from '../repositories/gameRepository.js';

const games = [
  { gameName: "The Legend of Zelda: Breath of the Wild", gameAgeLimit: 12 },
  { gameName: "Super Mario Odyssey", gameAgeLimit: 3 },
  { gameName: "Minecraft", gameAgeLimit: 7 },
  { gameName: "Fortnite", gameAgeLimit: 12 },
  { gameName: "Call of Duty: Modern Warfare", gameAgeLimit: 16 },
  { gameName: "FIFA 23", gameAgeLimit: 3 },
  { gameName: "God of War", gameAgeLimit: 18 },
  { gameName: "Overwatch", gameAgeLimit: 12 },
  { gameName: "Cyberpunk 2077", gameAgeLimit: 18 },
  { gameName: "Elden Ring", gameAgeLimit: 18 }
];

export async function seedGames() {
  try {
    await sequelize.sync();

    const existingGames = await getAllGames();
    if (existingGames.length > 0) {
      console.log('Games table is not empty. Seeding skipped.');
      return; // Exit the function
    }

    console.log(`Seeding ${games.length} video games...`);

    for (const game of games) {
      await createGame(game);
      console.log(`Created game: ${game.gameName} (Age limit: ${game.gameAgeLimit}+)`);
    }

    console.log('Seeding completed!');
  } catch (error) {
    console.error('Error seeding games:', error);
  }
}
