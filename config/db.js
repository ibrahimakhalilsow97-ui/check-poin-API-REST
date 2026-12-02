
    /* Importer Mongoose pour communiquer avec MongoDB */
    import mongoose from "mongoose";

    /* Fonction pour connecter notre application à MongoDB */
    const connectDB = async () => {
    try {
        /* Établir la connexion avec notre base de données */
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connexion MongoDB réussie !");
    } catch (error) {
        /* Afficher l'erreur en cas de problème */
        console.error("Erreur de connexion MongoDB :", error.message);

        process.exit(1);
    }
    };

    /* Exporter la fonction pour pouvoir l'utiliser ailleurs */
    export default connectDB;
