import Usuario from "../../models/Usuario.js";
import { connectDB } from "../../config/db.js";

export default async function handler(req, res) {
try {
    await connectDB();
    const usuarios = await Usuario.find();
    res.status(200).json(usuarios);
} catch (error) {
    res.status(500).json({
    error: "Error al obtener usuarios",
    detalle: error.message
    });
}
}
