require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.NEWSDATA_API_KEY;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/noticias', async (req, res) => {
    try {
        console.log(">>> Intentando conectar con NewsData API...");
        const response = await fetch(`https://newsdata.io/api/1/latest?apikey=${API_KEY}&category=technology&language=es`);
        const data = await response.json();

        if (data.status === "success") {
            console.log(">>> Datos recibidos con éxito.");
            res.json(data);
        } else {
            console.error(">>> Error de la API:", data.results ? data.results.message : "Clave inválida o límite alcanzado");
            res.status(500).json(data);
        }
    } catch (error) {
        console.error(">>> Error de Red:", error);
        res.status(500).json({ status: "error", message: "No hay conexión" });
    }
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));