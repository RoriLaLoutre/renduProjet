import express from "express";
import * as userGameConfigController from "../controllers/userGameConfigController.js";
import { authenticateToken, authorizeSelfOrAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticateToken);

/**
 * @swagger
 * /user-game-config/{id}:
 *   get:
 *     summary: Récupère la configuration d'un utilisateur par ID
 *     tags:
 *       - UserGameConfig
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la configuration utilisateur
 *     responses:
 *       200:
 *         description: Configuration récupérée avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé
 *       404:
 *         description: Configuration non trouvée
 */
router.get("/:id", authorizeSelfOrAdmin, userGameConfigController.getUserGameConfigById);

/**
 * @swagger
 * /user-game-config/{id}:
 *   put:
 *     summary: Met à jour la configuration d'un utilisateur par ID
 *     tags:
 *       - UserGameConfig
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la configuration utilisateur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               settings:
 *                 type: object
 *                 example: { "volume": 80, "difficulty": "hard" }
 *     responses:
 *       200:
 *         description: Configuration mise à jour avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé
 *       404:
 *         description: Configuration non trouvée
 */
router.put("/:id", authorizeSelfOrAdmin, userGameConfigController.updateUserGameConfig);

/**
 * @swagger
 * /user-game-config/{id}:
 *   delete:
 *     summary: Supprime la configuration d'un utilisateur par ID
 *     tags:
 *       - UserGameConfig
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la configuration utilisateur
 *     responses:
 *       204:
 *         description: Configuration supprimée avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès refusé
 *       404:
 *         description: Configuration non trouvée
 */
router.delete("/:id", authorizeSelfOrAdmin, userGameConfigController.deleteUserGameConfig);

export default router;
