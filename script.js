const robloxItems = [
    { id: 1, name: "Workspace", icon: "🌍", desc: "Contenedor 3D" },
    { id: 2, name: "Part", icon: "🧱", desc: "Instance.new('Part')" },
    { id: 3, name: "LocalScript", icon: "📜", desc: "Ejecución Cliente" },
    { id: 4, name: "ServerScript", icon: "⚙️", desc: "Ejecución Servidor" },
    { id: 5, name: "RemoteEvent", icon: "📡", desc: "Red Cliente-Servidor" },
    { id: 6, name: "Humanoid", icon: "🧍", desc: "Control de Personaje" },
    { id: 7, name: "ReplicatedStorage", icon: "📦", desc: "Almacén Compartido" },
    { id: 8, name: "TweenService", icon: "✨", desc: "Animación de Props" },
    { id: 9, name: "Vector3", icon: "📐", desc: "Posición X, Y, Z" },
    { id: 10, name: "CFrame", icon: "🧭", desc: "Posición y Rotación" },
    { id: 11, name: "DataStore", icon: "💾", desc: "Guardar Progreso" },
    { id: 12, name: "ModuleScript", icon: "🧩", desc: "Código Reutilizable" },
    { id: 13, name: "Touched", icon: "💥", desc: "Evento de Colisión" },
    { id: 14, name: "Players", icon: "👥", desc: "Servicio de Jugadores" },
    { id: 15, name: "StarterGui", icon: "🖥️", desc: "Interfaz de Usuario" },
    { id: 16, name: "Lighting", icon: "☀️", desc: "Iluminación y Cielo" },
    { id: 17, name: "task.wait()", icon: "⏱️", desc: "Pausa en Lua" },
    { id: 18, name: "Raycast", icon: "🔦", desc: "Detección por Láser" },
    { id: 19, name: "ProximityPrompt", icon: "🔘", desc: "Interacción Tecla E" },
    { id: 20, name: "Leaderstats", icon: "🏆", desc: "Tabla de Puntos" }
];

const board = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initGame() {
    board.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    
    movesDisplay.textContent = moves;
    pairsDisplay.textContent = `0 / ${robloxItems.length}`;
    winModal.classList.add('hidden');

    const deck = shuffle([...robloxItems, ...robloxItems]);

    deck.forEach((item) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = item.id;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">
                <div class="card-icon">${item.icon}</div>
                <div class="card-title">${item.name}</div>
                <div class="card-desc">${item.desc}</div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card === flippedCards[0]) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.id === card2.dataset.id;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');
    matchedPairs++;
    pairsDisplay.textContent = `${matchedPairs} / ${robloxItems.length}`;
    
    resetTurn();

    if (matchedPairs === robloxItems.length) {
        setTimeout(() => {
            finalMovesDisplay.textContent = moves;
            winModal.classList.remove('hidden');
        }, 600);
    }
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        resetTurn();
    }, 900);
}

function resetTurn() {
    [flippedCards, lockBoard] = [[], false];
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

initGame();
