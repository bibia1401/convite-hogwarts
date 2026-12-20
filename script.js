
const video = document.getElementById("cena");
const iniciar = document.getElementById("iniciar");
const lumos = document.getElementById("lumos");
const alternativa = document.getElementById("alternativa");
const selo = document.getElementById("selo");
const pergaminho = document.getElementById("pergaminho");

const arquivos = [
    "01_Hogwarts.mp4.MP4",
    "02_Lumos.mp4.MOV",
    "03_Envelope.mp4.MOV",
    "04_Abertura.mp4.MOV"
];

let etapa = 0;
let reconhecimento;
let temporizador;

video.playsInline = true;
video.preload = "auto";

const preCarregados = arquivos.map(arquivo => {
    const v = document.createElement("video");
    v.preload = "auto";
    v.src = "assets/" + arquivo;
    return v;
});

function mostrarConvite() {
    clearTimeout(temporizador);
    etapa = 5;
    video.pause();
    video.hidden = true;
    iniciar.hidden = true;
    lumos.hidden = true;
    alternativa.hidden = true;
    selo.hidden = true;
    pergaminho.hidden = false;
    pergaminho.style.display = "block";
}

function reproduzir(numero) {
    clearTimeout(temporizador);
    etapa = numero;

    video.hidden = false;
    video.style.display = "block";
    video.src = "assets/" + arquivos[numero - 1];

    video.load();

    video.play().catch(() => {
        if (etapa !== numero) return;

        if (numero === 4) {
            mostrarConvite();
        } else {
            video.controls = true;
        }
    });

    if (numero === 4) {
        temporizador = setTimeout(() => {
            if (etapa === 4) mostrarConvite();
        }, 8000);
    }
}

iniciar.onclick = () => {
    iniciar.hidden = true;
    reproduzir(1);
};

video.onended = () => {
    if (etapa === 1) {
        lumos.hidden = false;
        alternativa.hidden = false;
    } else if (etapa === 2) {
        reproduzir(3);
    } else if (etapa === 3) {
        selo.hidden = false;
    } else if (etapa === 4) {
        mostrarConvite();
    }
};

video.onerror = () => {
    if (etapa === 4) {
        mostrarConvite();
    }
};

function realizarFeitico() {
    if (etapa !== 1) return;

    lumos.hidden = true;
    alternativa.hidden = true;

    if (reconhecimento) {
        reconhecimento.abort();
    }

    reproduzir(2);
}

alternativa.onclick = realizarFeitico;

lumos.onclick = () => {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Realize o feitiço por toque.");
        return;
    }

    reconhecimento = new SpeechRecognition();
    reconhecimento.lang = "pt-BR";
    reconhecimento.continuous = false;
    reconhecimento.interimResults = false;

    reconhecimento.onstart = () => {
        lumos.textContent = "Ouvindo... Diga LUMOS!";
    };

    reconhecimento.onresult = evento => {
        const palavra = evento.results[0][0]
            .transcript.toLowerCase();

        if (palavra.includes("lumos")) {
            realizarFeitico();
        } else {
            alert("Tente novamente. Diga Lumos!");
        }
    };

    reconhecimento.onerror = () => {
        lumos.textContent = "Tentar novamente";
    };

    reconhecimento.onend = () => {
        lumos.textContent = "Dizer Lumos";
    };

    try {
        reconhecimento.start();
    } catch {
        lumos.textContent = "Tentar novamente";
    }
};

selo.onclick = () => {
    selo.hidden = true;
    reproduzir(4);
};

document.getElementById("localizacao").onclick = () => {
    alert("Localização em breve!");
};

document.getElementById("presenca").onclick = () => {
    alert("Confirmação de presença em breve!");
};

document.getElementById("presentes").onclick = () => {
    alert("Sugestões de presentes em breve!");
};
