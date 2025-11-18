// backend/server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors"; // <-- Ajouté
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());        // <-- IMPORTANT pour le frontend
app.use(express.json());

// URL par défaut si .env manque
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bookclub";

// Connexion MongoDB
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connecté"))
.catch(err => console.error("❌ Erreur de connexion MongoDB :", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

// Lancement du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur démarré sur le port ${PORT}`));
