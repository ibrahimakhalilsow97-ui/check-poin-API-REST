
    import mongoose from "mongoose";

    /* Définir le schéma utilisateur */
    const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true,
        min: 0
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    }
    }, {
    timestamps: true
    });

    /* Créer le modèle User */
    const User = mongoose.model("User", userSchema);

    /* Exporter le modèle */
    export default User;
