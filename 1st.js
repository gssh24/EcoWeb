// ---------- Normalizar nombres ----------
function normalizeName(str){
    if(!str) return "";
    try {
        return str.toString().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
    } catch(e) {
        return str.toString().toLowerCase().replace(/\s+/g,' ').trim();
    }
}

// ---------- Secciones ----------
function mostrarInfo(){
    document.getElementById("infoSection").classList.remove("hidden");
    document.getElementById("mapSection").classList.add("hidden");
    document.getElementById("quizSection").classList.add("hidden");
    if(!document.getElementById("infoContent").innerHTML.trim()){
        document.getElementById("infoContent").innerHTML = `
            <h3>🌳 Deforestación</h3>
            <p>La deforestación es la pérdida de bosques y selvas por actividades humanas como la agricultura, ganadería, minería y urbanización.</p>
            <h3>🔥 Incendios forestales</h3>
            <p>Los incendios forestales destruyen hábitats, liberan CO₂ y afectan a comunidades enteras. Pueden ser provocados o naturales, pero el cambio climático los intensifica.</p>
            <h3>🌍 Huella de carbono</h3>
            <p>La huella de carbono mide los gases de efecto invernadero emitidos por un país o persona. La deforestación y los incendios incrementan significativamente esta huella.</p>
            <h3>🦉 Biodiversidad</h3>
            <p>Los bosques son el hogar de millones de especies. La pérdida de estos ecosistemas amenaza la supervivencia de flora y fauna únicas.</p>
        `;
    }
}

function mostrarMapa(){
    document.getElementById("infoSection").classList.add("hidden");
    document.getElementById("mapSection").classList.remove("hidden");
    document.getElementById("quizSection").classList.add("hidden");
    setTimeout(()=>{ if(window.map) window.map.invalidateSize(); }, 200);
}

function mostrarCuestionario(){
    document.getElementById("infoSection").classList.add("hidden");
    document.getElementById("mapSection").classList.add("hidden");
    document.getElementById("quizSection").classList.remove("hidden");
    cargarCuestionario();
}

// ---------- Inicialización ----------
document.addEventListener('DOMContentLoaded', ()=>{
    document.getElementById("btnInfo").addEventListener("click", mostrarInfo);
    document.getElementById("btnMapa").addEventListener("click", mostrarMapa);
    document.getElementById("btnQuiz").addEventListener("click", mostrarCuestionario);

    mostrarInfo();  // empieza mostrando info
    initMapAndData();

    document.getElementById("submitQuiz").addEventListener("click", handleSubmitQuiz);
});

// ---------- Datos y mapa ----------
function initMapAndData(){
    window.map = L.map('map',{preferCanvas:true}).setView([0,0],2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18}).addTo(window.map);

    const countryInfo = {
        "Brasil": {deforestacion:"Brasil enfrenta graves problemas de deforestación en la Amazonía.", incendios:"Incendios frecuentes durante la estación seca.", carbono:"Es uno de los mayores emisores de CO₂ por deforestación.", biodiversidad:"El Amazonas es uno de los ecosistemas más biodiversos del planeta."},
        "Paraguay": {deforestacion:"El Chaco es uno de los ecosistemas más afectados.", incendios:"Incendios recurrentes en temporada seca.", carbono:"Huella de carbono alta por agricultura y ganadería.", biodiversidad:"El Chaco alberga especies como el tatú carreta y el jaguar."},
        "Argentina": {deforestacion:"Deforestación en el Chaco y tala en bosques andinos.", incendios:"Incendios en Córdoba y el Delta del Paraná.", carbono:"Huella de carbono media-alta por agricultura intensiva.", biodiversidad:"El Yungas y la Patagonia son regiones críticas."},
        "Chile": {deforestacion:"Pérdida de bosques nativos en el centro-sur.", incendios:"Graves incendios en Valparaíso y Biobío.", carbono:"Emisiones en aumento por incendios.", biodiversidad:"Bosques templados únicos y vulnerables."},
        "España": {deforestacion:"Bosques fragmentados, menor deforestación directa.", incendios:"Alta incidencia en Galicia y sur peninsular.", carbono:"Huella de carbono ligada a incendios y urbanización.", biodiversidad:"Ecosistemas mediterráneos muy frágiles."},
        "Colombia": {deforestacion:"Deforestación en la Amazonía y región Andina.", incendios:"Incendios frecuentes en la temporada seca.", carbono:"Altas emisiones por tala ilegal y agricultura.", biodiversidad:"Gran diversidad de flora y fauna tropical."},
        "México": {deforestacion:"Deforestación en la Sierra Madre y selvas del sur.", incendios:"Incendios frecuentes en zonas montañosas.", carbono:"Emisiones crecientes ligadas a urbanización.", biodiversidad:"México es un país megadiverso con especies endémicas."},
        "Estados Unidos": {deforestacion:"Deforestación moderada en bosques nativos.", incendios:"Incendios graves en California y Texas.", carbono:"Huella de carbono alta por industria y transporte.", biodiversidad:"Diversidad de ecosistemas desde bosques hasta desiertos."},
        "Bolivia": {deforestacion:"Deforestación en la Chiquitanía y Amazonía.", incendios:"Incendios masivos en zonas forestales.", carbono:"Altas emisiones por quema de pastizales.", biodiversidad:"Gran diversidad en la Amazonía y Chiquitanía."},
        "Uruguay": {deforestacion:"Pérdida de bosque nativo en zonas rurales.", incendios:"Incendios menores, estacionales.", carbono:"Huella de carbono media por ganadería y agricultura.", biodiversidad:"Biodiversidad moderada con especies locales."}
    };

    const countryCoords = {
        "Brasil": [-14.235, -51.925],
        "Paraguay": [-23.4425, -58.4438],
        "Argentina": [-38.4161, -63.6167],
        "Chile": [-35.6751, -71.543],
        "España": [40.4637, -3.7492],
        "Colombia": [4.5709, -74.2973],
        "México": [23.6345, -102.5528],
        "Estados Unidos": [37.0902, -95.7129],
        "Bolivia": [-16.2902, -63.5887],
        "Uruguay": [-32.5228, -55.7658]
    };

    for(const [pais, coords] of Object.entries(countryCoords)){
        const marker = L.marker(coords).addTo(window.map).bindPopup(`<b>${pais}</b><br>Haz clic para más información`);
        marker.on("click", ()=>{
            const info = countryInfo[pais];
            if(info){
                document.getElementById("infoBox").innerHTML = `
                    <h2>${pais}</h2>
                    <h3>🌳 Estado forestal</h3><p>${info.deforestacion}</p>
                    <h3>🔥 Incendios</h3><p>${info.incendios}</p>
                    <h3>🌍 Huella de carbono</h3><p>${info.carbono}</p>
                    <h3>🦉 Biodiversidad</h3><p>${info.biodiversidad}</p>
                `;
            }
        });
    }
}

// ---------- Cuestionario ----------
const niveles=[
    {nombre:"Nivel 1",preguntas:[
        {q:"¿Cuál es la principal causa de la deforestación?",o:["Expansión agrícola","Turismo","Carreteras"],a:"Expansión agrícola"},
        {q:"¿Qué gas aumenta por la deforestación?",o:["Oxígeno","CO₂","Nitrógeno"],a:"CO₂"},
        {q:"¿Qué ecosistema es más afectado en Brasil?",o:["Amazonía","Sahara","Alpes"],a:"Amazonía"},
        {q:"¿Qué recurso producen los árboles?",o:["Petróleo","Oxígeno","Plástico"],a:"Oxígeno"}
    ]},
    {nombre:"Nivel 2",preguntas:[
        {q:"¿Qué país sufre deforestación en el Chaco?",o:["Paraguay","Canadá","Japón"],a:"Paraguay"},
        {q:"¿Qué animales pierden hábitat por deforestación?",o:["Monos y aves","Tiburones","Pingüinos"],a:"Monos y aves"},
        {q:"¿Qué provoca la desertificación?",o:["Pérdida de suelos fértiles","Más lluvias","Nieve"],a:"Pérdida de suelos fértiles"},
        {q:"¿Qué ciclo natural altera la deforestación?",o:["Ciclo del agua","Ciclo lunar","Ciclo solar"],a:"Ciclo del agua"}
    ]},
    {nombre:"Nivel 3",preguntas:[
        {q:"¿Qué país europeo sufre incendios en Galicia?",o:["España","Francia","Italia"],a:"España"},
        {q:"¿Qué función cumplen los bosques?",o:["Producir oxígeno","Generar plástico","Fabricar autos"],a:"Producir oxígeno"},
        {q:"¿Qué tipo de incendios pueden ser causados por rayos?",o:["Naturales","Artificiales","Industriales"],a:"Naturales"},
        {q:"¿Qué palabra describe a quien cuida los bosques?",o:["Guardián","Consumidor","Destructor"],a:"Guardián"}
    ]}
];

let nivelActual=0;

function cargarCuestionario(){
    const quizContainer=document.getElementById("quiz");
    quizContainer.innerHTML=`<h3>${niveles[nivelActual].nombre}</h3>`;
    niveles[nivelActual].preguntas.forEach((p,i)=>{
        const div=document.createElement("div");
        div.innerHTML=`<p>${p.q}</p>`+
            p.o.map(opt=>`<label><input type="radio" name="q${i}" value="${opt}"> ${opt}</label><br>`).join("");
        quizContainer.appendChild(div);
    });
}

function handleSubmitQuiz(){
    let score=0;
    const preguntas=niveles[nivelActual].preguntas;
    preguntas.forEach((p,i)=>{
        const selected=document.querySelector(`input[name="q${i}"]:checked`);
        if(selected && selected.value===p.a) score++;
    });

    const resultBox=document.getElementById("quizResult");
    if(nivelActual<niveles.length-1){
        resultBox.innerText=`Aciertos en ${niveles[nivelActual].nombre}: ${score} de ${preguntas.length}. Avanza al siguiente nivel.`;
        nivelActual++;
        cargarCuestionario();
    } else {
        let mensajeFinal="";
        if(score<=4) mensajeFinal="🌱 Retoño del bosque: aún tienes mucho por aprender.";
        else if(score<=8) mensajeFinal="🍃 Amante de la naturaleza: buen conocimiento, sigue así.";
        else mensajeFinal="🌍 Guardián del planeta: excelente, eres un protector del ambiente.";
        resultBox.innerText=`Resultado final: ${mensajeFinal}`;
    }
}
