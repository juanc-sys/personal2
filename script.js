const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
const pregunta = document.getElementById('pregunta');
const background = document.getElementById('corazones-background');

let fase = "inicial"; 
let tamañoSi = 1;

function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon-volador');
    corazon.innerHTML = '❤️';
    corazon.style.left = Math.random() * 100 + 'vw';
    corazon.style.top = Math.random() * 100 + 'vh';
    background.appendChild(corazon);
    setTimeout(() => corazon.remove(), 4000);
}
setInterval(crearCorazon, 150);

function volverAInicio() {
    fase = "inicial";
    pregunta.innerText = "¿Quieres ser mi novia?";
    btnSi.innerText = "Sí";
    btnNo.innerText = "No";
    tamañoSi = 1;
    btnNo.style.transform = `scale(1)`;
}

// LÓGICA DE BOTONES
btnSi.addEventListener('click', () => {
    if (fase === "inicial") {
        // ACEPTÓ SER NOVIA
        document.getElementById('main-card').innerHTML = `
            <div class="corazon-centro">
                <div class="contenido">
                    <h1>¡Sabía que dirías eso! ❤️😍</h1>
                </div>
            </div>`;
    } else if (fase === "segura") {
        // DIJO QUE SI ESTÁ SEGURA DE DECIR QUE NO
        fase = "segurisima";
        pregunta.innerText = "¿Estás segurísima? 🤨";
        btnSi.innerText = "Sí";
        btnNo.innerText = "No";
        tamañoSi += 0.5;
        btnNo.style.transform = `scale(${tamañoSi})`;
    } else if (fase === "segurisima") {
        // DIJO QUE SI ESTÁ SEGURÍSIMA DEL NO
        pregunta.innerText = "Está bien, lo entiendo 😔";
        btnSi.style.display = 'none';
        btnNo.style.display = 'none';
    }
});

btnNo.addEventListener('click', () => {
    if (fase === "inicial") {
        // PRIMER INTENTO DE RECHAZO
        fase = "segura";
        pregunta.innerText = "¿Estás segura? 🤨";
        btnSi.innerText = "Sí";
        btnNo.innerText = "No";
        tamañoSi += 0.5;
        btnNo.style.transform = `scale(${tamañoSi})`;
    } else if (fase === "segura" || fase === "segurisima") {
        // SI DICE QUE NO A "ESTÁS SEGURA", REGRESA AL INICIO
        volverAInicio();
    }
});