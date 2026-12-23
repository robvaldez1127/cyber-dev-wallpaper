
// ==========================================
// CYBER DEVELOPER WALLPAPER
// Phase 4: Matrix Code Rain
// ==========================================

const matrixCanvas = document.getElementById("matrixCanvas");
const matrixCtx = matrixCanvas.getContext("2d");

const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789" +
    "{}[]<>/+=-_*&%$#@!?;:";

const fontSize = 16;
const frameInterval = 1000 / 12;

let columns;
let drops = [];
let lastFrame = 0;

// Resize canvas to match the screen
function resizeMatrix() {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;

    columns = Math.floor(matrixCanvas.width / fontSize);

    drops = Array.from(
        { length: columns },
        () => Math.random() * -50
    );
}

// Draw falling characters
function drawMatrix() {
    // Create fading trails
    matrixCtx.fillStyle = "rgba(5, 12, 24, 0.12)";

    matrixCtx.fillRect(
        0,
        0,
        matrixCanvas.width,
        matrixCanvas.height
    );

    matrixCtx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
        const character = characters.charAt(
            Math.floor(Math.random() * characters.length)
        );

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        matrixCtx.fillStyle =
            Math.random() > 0.97
                ? "#e0f2fe"
                : "#38bdf8";

        matrixCtx.fillText(character, x, y);

        // Restart falling characters
        if (
            y > matrixCanvas.height &&
            Math.random() > 0.975
        ) {
            drops[i] = Math.random() * -20;
        }

        drops[i] += 0.65;
    }
}

// Limit animation to 15 FPS
function animateMatrix(timestamp) {
    if (timestamp - lastFrame >= frameInterval) {
        drawMatrix();
        lastFrame = timestamp;
    }

    requestAnimationFrame(animateMatrix);
}

// Initialize
resizeMatrix();

window.addEventListener("resize", resizeMatrix);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (!reducedMotion.matches) {
    requestAnimationFrame(animateMatrix);
}

// ==========================================
// Phase 5: Real-Time Clock and Date
// ==========================================

const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");

function updateClock() {
    const now = new Date();

    clockElement.textContent = now.toLocaleTimeString(
        "en-GB",
        {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }
    );

    dateElement.textContent = now.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    ).toUpperCase();
}

// Initialize clock immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);

// ==========================================
// Phase 6: Animated Terminal
// ==========================================

const terminalOutput = document.getElementById("terminal-output");

const terminalMessages = [
    "$ initializing workspace...",
    "[OK] System initialized",
    "$ git status",
    "Working tree clean.",
    "$ npm run build",
    "[OK] Build successful",
    "$ connecting to database...",
    "[OK] Connection established",
    "$ running diagnostics...",
    "[OK] All systems operational",
    "$ loading developer environment...",
    "[OK] Workspace ready",
    "$ git push origin main",
    "[OK] Deployment successful",
    "$ build. learn. repeat."
];

let messageIndex = 0;
let characterIndex = 0;
let currentLine = null;

const maxLines = 4;
const typingSpeed = 45;
const messageDelay = 1800;

function typeTerminal() {
    const message = terminalMessages[messageIndex];

    if (characterIndex === 0) {
        currentLine = document.createElement("div");
        terminalOutput.appendChild(currentLine);

        while (terminalOutput.children.length > maxLines) {
            terminalOutput.removeChild(
                terminalOutput.firstChild
            );
        }
    }

    if (characterIndex < message.length) {
        currentLine.textContent += message.charAt(characterIndex);
        characterIndex++;

        setTimeout(typeTerminal, typingSpeed);
    } else {
        characterIndex = 0;

        messageIndex =
            (messageIndex + 1) % terminalMessages.length;

        setTimeout(typeTerminal, messageDelay);
    }
}

typeTerminal();

// ==========================================
// Phase 7: Animated Network Particles
// ==========================================

const particleCanvas = document.getElementById("particleCanvas");
const particleCtx = particleCanvas.getContext("2d");

const particleCount = 60;
const connectionDistance = 200;
const particleFrameInterval = 1000 / 15;

let particles = [];
let lastParticleFrame = 0;

// Resize canvas
function resizeParticles() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;

    initializeParticles();
}

// Generate particles
function initializeParticles() {
    particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * particleCanvas.width,
            y: Math.random() * particleCanvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 1.5 + 0.5
        });
    }
}

// Draw particles and connections
function drawParticles() {
    particleCtx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce at screen edges
        if (
            particle.x <= 0 ||
            particle.x >= particleCanvas.width
        ) {
            particle.vx *= -1;
        }

        if (
            particle.y <= 0 ||
            particle.y >= particleCanvas.height
        ) {
            particle.vy *= -1;
        }

        // Draw particle
        particleCtx.beginPath();

        particleCtx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        particleCtx.fillStyle = "#38bdf8";
        particleCtx.fill();
    });

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
                const opacity =
                    (1 - distance / connectionDistance) * 0.4;

                particleCtx.beginPath();

                particleCtx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                particleCtx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                particleCtx.strokeStyle =
                    `rgba(56, 189, 248, ${opacity})`;

                particleCtx.lineWidth = 0.7;
                particleCtx.stroke();
            }
        }
    }
}

// Limit animation to approximately 20 FPS


function animateParticles(timestamp) {
    if (
        !document.hidden &&
        timestamp - lastParticleFrame >= particleFrameInterval
    ) {
        drawParticles();
        lastParticleFrame = timestamp;
    }

    requestAnimationFrame(animateParticles);
}

 
