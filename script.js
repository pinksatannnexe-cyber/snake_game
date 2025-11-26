// Sélection du canvas et définition du contexte
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Taille du jeu
canvas.width = 500;
canvas.height = 500;

// Taille de la grille et du serpent
const box = 20;
let snake = [{ x: 200, y: 200 }]; // Position initiale
let direction = "RIGHT";
let food = generateFood();
let score = 0; // Ajout du score

// Élément pour afficher le score
const scoreElement = document.getElementById("score");

// Générer la nourriture aléatoirement
function generateFood() {
    return {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
}

// Gestion du clavier pour déplacer le serpent
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// Mettre à jour le jeu
function update() {
    let head = { ...snake[0] };

    // Déplacer la tête selon la direction
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Vérifier si le serpent mange la nourriture
    if (head.x === food.x && head.y === food.y) {
        food = generateFood(); // Générer une nouvelle nourriture
        score += 10; // Augmenter le score de 10 points
        updateScoreDisplay(); // Mettre à jour l'affichage du score
    } else {
        snake.pop(); // Supprimer la dernière partie du corps si pas de nourriture
    }

    // Ajouter la nouvelle tête
    snake.unshift(head);

    // Vérifier les collisions (mur ou soi-même)
    if (
        head.x < 0 || head.x >= canvas.width ||
        head.y < 0 || head.y >= canvas.height ||
        snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)
    ) {
        alert(`Game Over ! Votre score: ${score}`);
        // Réinitialiser le jeu
        snake = [{ x: 200, y: 200 }];
        direction = "RIGHT";
        food = generateFood();
        score = 0; // Réinitialiser le score
        updateScoreDisplay(); // Mettre à jour l'affichage
    }
}

// Mettre à jour l'affichage du score
function updateScoreDisplay() {
    if (scoreElement) {
        scoreElement.textContent = `Score: ${score}`;
    }
}

// Dessiner le jeu
function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dessiner le serpent
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "lime" : "green";
        ctx.fillRect(segment.x, segment.y, box, box);
        ctx.strokeStyle = "darkgreen";
        ctx.strokeRect(segment.x, segment.y, box, box);
    });

    // Dessiner la nourriture
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);
}

// Boucle du jeu
function gameLoop() {
    update();
    draw();
}

// Initialiser l'affichage du score au démarrage
updateScoreDisplay();

// Exécuter le jeu toutes les 100ms
setInterval(gameLoop, 100);