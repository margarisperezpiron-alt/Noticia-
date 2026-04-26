let noticiasData = [];

// Imágenes tecnológicas variadas
const images = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500",
    "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=500",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500"
];

async function fetchNews() {
    const status = document.getElementById('api-status');
    const btn = document.getElementById('btn-descargar');

    try {
        const response = await fetch('/api/noticias');
        const data = await response.json();

        if (data.status === "success" && data.results.length > 0) {
            noticiasData = data.results.slice(0, 10);
            status.innerText = "ESTADO: CONEXIÓN SATELITAL ACTIVA";
            status.className = "text-success status-badge";
        } else {
            throw new Error("API Offline");
        }
    } catch (error) {
        status.innerText = "ESTADO: MODO DE RESPALDO (API OFFLINE)";
        status.className = "text-warning status-badge";
        cargarNoticiasDiversas();
    }
    btn.disabled = false;
    renderCards();
}

function renderCards() {
    const grid = document.getElementById('news-grid');
    grid.innerHTML = noticiasData.map((n, i) => `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100">
                <img src="${n.image_url || images[i]}" class="card-img-top news-img" onerror="this.src='${images[i]}'">
                <div class="card-body">
                    <span class="source-tag">${(n.source_id || 'Tech Intelligence').toUpperCase()}</span>
                    <h5 class="card-title mt-2">${n.title}</h5>
                    <p class="small text-secondary">${n.description ? n.description.substring(0, 100) + '...' : 'Análisis táctico en curso...'}</p>
                    <a href="${n.link}" target="_blank" class="btn btn-sm btn-outline-warning w-100 mt-3">VER REPORTE</a>
                </div>
            </div>
        </div>
    `).join('');
}

function cargarNoticiasDiversas() {
    noticiasData = [
        { title: "Nueva IA supera el test de Turing avanzado", source_id: "NeuralSys", link: "#" },
        { title: "Células solares de perovskita alcanzan récord", source_id: "EcoEnergy", link: "#" },
        { title: "Descubren exoplaneta con atmósfera de oxígeno", source_id: "SpaceXplore", link: "#" },
        { title: "Microchips de ADN: El futuro del almacenamiento", source_id: "BioData", link: "#" },
        { title: "Criptografía cuántica se vuelve comercial", source_id: "SecurNet", link: "#" },
        { title: "Robots colaborativos llegan a las PyMES", source_id: "Industry4.0", link: "#" },
        { title: "Baterías de grafeno cargan en segundos", source_id: "VoltNews", link: "#" },
        { title: "Telescopio detecta señales de radio antiguas", source_id: "DeepSpace", link: "#" },
        { title: "Realidad Aumentada cambia la cirugía médica", source_id: "HealthTech", link: "#" },
        { title: "Vehículos autónomos nivel 5 en pruebas", source_id: "AutoAI", link: "#" }
    ];
}

function descargarInforme() {
    let txt = "REPORTES DE INTELIGENCIA\n" + "=".repeat(30) + "\n";
    noticiasData.forEach((n, i) => txt += `${i+1}. ${n.title}\nLink: ${n.link}\n\n`);
    const blob = new Blob([txt], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = "Reporte_Tech.txt";
    a.click();
}

fetchNews();