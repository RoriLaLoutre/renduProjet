import express from "express";
import * as gameController from "../controllers/gameController.js";
import { authenticateToken, authorizeAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

/**
 * @swagger
 * /:
 *   post:
 *     summary: Crée un nouveau jeu (admin uniquement)
 *     tags:
 *       - Games
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Super Game
 *               description:
 *                 type: string
 *                 example: Description du jeu
 *               price:
 *                 type: number
 *                 example: 49.99
 *     responses:
 *       201:
 *         description: Jeu créé avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé (admin requis)
 */
router.post("/", authorizeAdmin, gameController.createGame);

/**
 * @swagger
 * /:
 *   get:
 *     summary: Récupère tous les jeux (admin uniquement)
 *     tags:
 *       - Games
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des jeux
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé (admin requis)
 */
router.get("/", authorizeAdmin, gameController.getAllGames);

/**
 * @swagger
 * /{id}:
 *   get:
 *     summary: Récupère un jeu par ID (admin uniquement)
 *     tags:
 *       - Games
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du jeu
 *     responses:
 *       200:
 *         description: Détails du jeu
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé (admin requis)
 *       404:
 *         description: Jeu non trouvé
 */
router.get("/:id", authorizeAdmin, gameController.getGameById);

/**
 * @swagger
 * /{id}:
 *   put:
 *     summary: Met à jour un jeu par ID (admin uniquement)
 *     tags:
 *       - Games
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du jeu
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Super Game Updated
 *               description:
 *                 type: string
 *                 example: Nouvelle description
 *               price:
 *                 type: number
 *                 example: 59.99
 *     responses:
 *       200:
 *         description: Jeu mis à jour avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé (admin requis)
 *       404:
 *         description: Jeu non trouvé
 */
router.put("/:id", authorizeAdmin, gameController.updateGame);

/**
 * @swagger
 * /{id}:
 *   delete:
 *     summary: Supprime un jeu par ID (admin uniquement)
 *     tags:
 *       - Games
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du jeu
 *     responses:
 *       200:
 *         description: Jeu supprimé avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé (admin requis)
 *       404:
 *         description: Jeu non trouvé
 */
router.delete("/:id", authorizeAdmin, gameController.deleteGame);

export default router;
