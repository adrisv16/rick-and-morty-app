import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema(
{
    nombre: {
    type: String,
    required: true,
    trim: true
    },
    email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
    },
    edad: {
    type: Number,
    required: false
    }
},
{
    timestamps: true
}
);

export default mongoose.models.Usuario || mongoose.model("Usuario", UsuarioSchema);
