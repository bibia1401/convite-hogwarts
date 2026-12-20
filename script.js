
const video = document.getElementById("cena");
const iniciar = document.getElementById("iniciar");
const lumos = document.getElementById("lumos");
const alternativa = document.getElementById("alternativa");
const selo = document.getElementById("selo");
const pergaminho = document.getElementById("pergaminho");

let etapa = 0;
let reconhecimento;

function reproduzir(arquivo, numero) {
    etapa = numero;
    video.src = "assets/" + arquivo;
    video.play().catch(() => {
        alert("Não foi possível reproduzir o vídeo.");
    });
}

iniciar.onclick = () => {
    iniciar.hidden = true;
    reproduzir("01_Hogwarts.mp4", 1);
};

video.onended = () => {
    if (etapa === 1) {
        lumos.hidden = false;
        alternativa.hidden = false;
    }

    else if (etapa === 2) {
        reproduzir("03_Envelope.mp4", 3);
    }

    else if (etapa === 3) {
        selo.hidden = false;
    }

    else if (etapa === 4) {
        video.hidden = true;
        pergaminho.hidden = false;
    }
};

function realizarFeitico() {
    if (etapa !== 1) return;

    lumos.hidden = true;
    alternativa.hidden = true;

    if (reconhecimento) {
        reconhecimento.abort();
    }

    reproduzir("02_Lumos.mp4", 2);
}

alternativa.onclick = realizarFeitico;

lumos.onclick = () => {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Use a opção de realizar o feitiço por toque.");
        return;
    }

    reconhecimento = new SpeechRecognition();
    reconhecimento.lang = "pt-BR";
    reconhecimento.continuous = false;
    reconhecimento.interimResults = false;

    reconhecimento.onstart = () => {
        lumos.textContent = "Ouvindo... Diga LUMOS!";
    };

    reconhecimento.onresult = (evento) => {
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
    reproduzir("04_Abertura.mp4", 4);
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
