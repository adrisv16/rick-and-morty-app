export default function handler(req, res) {
const { nombre } = req.query;

if (!nombre) {
    return res.status(400).json({ error: "Falta el parámetro 'nombre'" });
}

res.status(200).json({ mensaje: `Hola, ${nombre}!` });
}
