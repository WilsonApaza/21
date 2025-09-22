// ========================================
// REGALO DIGITAL ESPECIAL - JAVASCRIPT
// ========================================

// Crear partículas flotantes doradas
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = Math.random() * 8 + 4 + 'px';
    particle.style.animationDuration = Math.random() * 4 + 8 + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 12000);
}

// Crear partículas cada 1.5 segundos
setInterval(createParticle, 1500);

// Efecto de confeti dorado al cargar la página
function createConfetti() {
    const colors = ['#FFD54F', '#FFC107', '#FF8F00', '#FFD700', '#FFA000'];
    
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = Math.random() * 12 + 6 + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
            confetti.style.animation = `particleFloat ${Math.random() * 2 + 3}s linear forwards`;
            confetti.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.6)';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

// Función de sorpresa especial
function showSurprise() {
    // Crear explosión de corazones
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💛';
            heart.style.position = 'absolute';
            heart.style.fontSize = '30px';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.transform = 'translate(-50%, -50%)';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            
            // Generar valores aleatorios para la explosión
            const randomX = Math.random() * 400 - 200;
            const randomY = Math.random() * 400 - 200;
            const randomDuration = Math.random() * 2 + 2;
            
            heart.style.setProperty('--random-x', randomX + 'px');
            heart.style.setProperty('--random-y', randomY + 'px');
            heart.style.animation = `heartExplosion ${randomDuration}s ease-out forwards`;
            
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }

    // Crear mensaje de sorpresa
    const surpriseMessage = document.createElement('div');
    surpriseMessage.innerHTML = '¡Es asombroso lo lejos que estás y lo cerca que te siento! 💕';
    surpriseMessage.style.position = 'fixed';
    surpriseMessage.style.top = '50%';
    surpriseMessage.style.left = '50%';
    surpriseMessage.style.transform = 'translate(-50%, -50%)';
    surpriseMessage.style.background = 'rgba(255, 255, 255, 0.95)';
    surpriseMessage.style.padding = '20px 30px';
    surpriseMessage.style.borderRadius = '20px';
    surpriseMessage.style.fontSize = '1.5em';
    surpriseMessage.style.fontWeight = 'bold';
    surpriseMessage.style.color = '#FF8F00';
    surpriseMessage.style.zIndex = '1001';
    surpriseMessage.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
    surpriseMessage.style.animation = 'fadeInUp 0.5s ease-out';
    document.body.appendChild(surpriseMessage);
    
    setTimeout(() => {
        surpriseMessage.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => surpriseMessage.remove(), 500);
    }, 3000);
}

// Crear estrellas adicionales dinámicamente
function createFloatingStars() {
    const star = document.createElement('div');
    star.innerHTML = Math.random() > 0.5 ? '⭐' : '✨';
    star.style.position = 'absolute';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = '100%';
    star.style.fontSize = '15px';
    star.style.animation = 'floatUp 8s linear forwards';
    star.style.pointerEvents = 'none';
    document.body.appendChild(star);
    
    setTimeout(() => star.remove(), 8000);
}

// Efecto de click en la tarjeta
function addCardClickEffect() {
    const card = document.querySelector('.card');
    if (card) {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// Función para manejar errores de imagen
function handleImageError() {
    const img = document.getElementById('fotoAmiga');
    const placeholder = img.nextElementSibling;
    
    if (img && placeholder) {
        img.style.display = 'none';
        placeholder.style.display = 'flex';
    }
}

// Inicializar efectos cuando la página cargue
function initializeEffects() {
    // Ejecutar confeti al cargar
    createConfetti();
    
    // Agregar efecto de click a la tarjeta
    addCardClickEffect();
    
    // Crear estrellas flotantes cada 3 segundos
    setInterval(createFloatingStars, 3000);
    
    // Configurar manejo de errores de imagen
    const img = document.getElementById('fotoAmiga');
    if (img) {
        img.addEventListener('error', handleImageError);
    }
}

// Hacer la función showSurprise global para el botón
window.showSurprise = showSurprise;

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeEffects);

// Ejecutar también cuando la ventana cargue (por si acaso)
window.addEventListener('load', initializeEffects);
