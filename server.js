
    /* Importer Express */
    import express from "express";

    /* Importer dotenv */
    import dotenv from "dotenv";

    /* Importer notre fonction de connexion MongoDB */
    import connectDB from "./config/db.js";

    /* Importer le modèle User */
    import User from "./models/User.js";

    /* Charger les variables d'environnement */
    dotenv.config();

    /* Créer notre application Express */
    const app = express();

    /* Récupérer le port */
    const PORT = process.env.PORT || 5000;

    /* Middleware pour lire les données JSON */
    app.use(express.json());

    /* Route d'accueil */
    app.get("/", (req, res) => {
    res.send("Bienvenue sur notre API REST !");
    });

    /* Route GET : récupérer tous les utilisateurs */
    app.get("/api/users", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
        message: "Erreur lors de la récupération des utilisateurs",
        error: error.message
        });
    }
    });

    /* Route POST : créer un utilisateur */
    app.post("/api/users", async (req, res) => {
    try {
        const newUser = await User.create(req.body);

        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({
        message: "Erreur lors de la création de l'utilisateur",
        error: error.message
        });
    }
    });

    /* Route PUT : modifier un utilisateur par son ID */
    app.put("/api/users/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
        );

        if (!updatedUser) {
        return res.status(404).json({
            message: "Utilisateur introuvable"
        });
        }

        res.status(200).json(updatedUser);

    } catch (error) {
        res.status(400).json({
        message: "Erreur lors de la modification",
        error: error.message
        });
    }
    });

    /* Fonction principale de démarrage */
    const startServer = async () => {
    /* Connecter MongoDB */
    await connectDB();

    /* Démarrer Express */
    app.listen(PORT, () => {
        console.log(`Serveur démarré sur le port ${PORT}`);
    });
    };

    /* Lancer notre application */
    startServer();
