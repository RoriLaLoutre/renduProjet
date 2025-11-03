import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import 'dotenv/config';

export async function seedAdmin() {
  try {
    // si un admin existe déjà on sort
    const existingAdmin = await userModel.findOne({ where: { role: "admin" } });
    
    if (existingAdmin) {
      console.log("ℹ️  Un administrateur existe déjà");
      return;
    }

    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminBirthDate = process.env.ADMIN_BIRTHDATE || "1789-14-7";

    if (!adminPassword) {
      console.error("ADMIN_PASSWORD non défini dans le fichier .env");
      console.error("L'application démarre sans compte administrateur");
      return;
    }


    if (adminPassword.length < 12) {
      console.error("❌ Le mot de passe admin doit faire au moins 12 caractères");
      console.error("⚠️  L'application démarre sans compte administrateur");
      return;
    }


    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await userModel.create({
      username: adminUsername,
      password: hashedPassword,
      birthDate: new Date(adminBirthDate),
      role: "admin"
    });

    console.log("✅ Administrateur créé avec succès");

  } catch (error) {
    console.error("❌ Erreur lors de la création de l'administrateur:", error.message);
  }
}