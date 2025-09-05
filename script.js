// ===== VARIABLES GLOBALES =====
let currentStage = 1;
let completedStages = [];
const totalStages = 5;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeChallenge();
    setupStageNavigation();
    loadProgress();
});

// ===== CONFIGURACIÓN INICIAL =====
function initializeChallenge() {
    console.log('🎯 Desafío Web Progresivo iniciado');
    updateProgressBar();
    showStage(1);
}

// ===== NAVEGACIÓN ENTRE ETAPAS =====
function setupStageNavigation() {
    const stageButtons = document.querySelectorAll('.stage-btn');
    
    stageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const stageNumber = parseInt(this.dataset.stage);
            
            // Solo permitir acceso a etapas completadas o la siguiente
            if (stageNumber <= Math.max(...completedStages, 0) + 1) {
                showStage(stageNumber);
            } else {
                showMessage('⚠️ Debes completar las etapas anteriores primero', 'error');
            }
        });
    });
}

function showStage(stageNumber) {
    // Ocultar todas las etapas
    document.querySelectorAll('.stage').forEach(stage => {
        stage.classList.remove('active');
    });
    
    // Mostrar la etapa seleccionada
    const targetStage = document.getElementById(`stage${stageNumber}`);
    if (targetStage) {
        targetStage.classList.add('active');
        currentStage = stageNumber;
        updateStageButtons();
    }
}

function updateStageButtons() {
    const stageButtons = document.querySelectorAll('.stage-btn');
    
    stageButtons.forEach(button => {
        const stageNumber = parseInt(button.dataset.stage);
        
        // Remover todas las clases de estado
        button.classList.remove('active', 'completed');
        
        // Añadir clase apropiada
        if (stageNumber === currentStage) {
            button.classList.add('active');
        } else if (completedStages.includes(stageNumber)) {
            button.classList.add('completed');
        }
        
        // Deshabilitar etapas no accesibles
        if (stageNumber > Math.max(...completedStages, 0) + 1) {
            button.style.opacity = '0.5';
            button.style.cursor = 'not-allowed';
        } else {
            button.style.opacity = '1';
            button.style.cursor = 'pointer';
        }
    });
}

// ===== VERIFICACIÓN DE ETAPAS =====

// ETAPA 1: HTML Básico
function checkStage1() {
    const workspace = document.getElementById('htmlWorkspace');
    const content = workspace.textContent.toLowerCase();
    
    const requirements = {
        article: content.includes('article') || content.includes('<article>'),
        heading: content.includes('h1') || content.includes('h2') || content.includes('título'),
        paragraph: content.includes('párrafo') || content.includes('p>') || content.includes('texto'),
        list: content.includes('lista') || content.includes('ol>') || content.includes('ul>'),
        image: content.includes('imagen') || content.includes('img') || content.includes('alt'),
        link: content.includes('enlace') || content.includes('<a') || content.includes('href')
    };
    
    const completed = Object.values(requirements).filter(Boolean).length;
    const total = Object.keys(requirements).length;
    
    if (completed >= 4) { // Permitir pasar con 4 de 6 requisitos
        completeStage(1, `¡Excelente! Has completado ${completed}/${total} elementos HTML. 🎉`);
    } else {
        showFeedback(1, `Necesitas más elementos. Completados: ${completed}/${total}. ¡Sigue intentando! 💪`, 'error');
    }
}

// ETAPA 2: CSS Styling
function checkStage2() {
    const workspace = document.getElementById('cssWorkspace');
    const content = workspace.textContent.toLowerCase();
    
    const requirements = {
        background: content.includes('background') || content.includes('fondo'),
        font: content.includes('font') || content.includes('fuente'),
        padding: content.includes('padding') || content.includes('espaciado'),
        margin: content.includes('margin') || content.includes('margen'),
        hover: content.includes('hover') || content.includes('efecto'),
        color: content.includes('color') || content.includes('#') || content.includes('rgb')
    };
    
    const completed = Object.values(requirements).filter(Boolean).length;
    const total = Object.keys(requirements).length;
    
    if (completed >= 4) {
        completeStage(2, `¡Fantástico! Tu CSS tiene ${completed}/${total} propiedades. 🎨`);
    } else {
        showFeedback(2, `Añade más estilos CSS. Completados: ${completed}/${total}. ¡Experimenta más! 🎯`, 'error');
    }
}

// ETAPA 3: Layouts
function checkStage3() {
    const workspace = document.getElementById('layoutWorkspace');
    const content = workspace.textContent.toLowerCase();
    
    const requirements = {
        flexbox: content.includes('flex') || content.includes('flexbox'),
        cards: content.includes('tarjeta') || content.includes('card') || content.includes('contenedor'),
        responsive: content.includes('responsive') || content.includes('media') || content.includes('@media'),
        shadow: content.includes('shadow') || content.includes('sombra'),
        justify: content.includes('justify') || content.includes('align') || content.includes('center')
    };
    
    const completed = Object.values(requirements).filter(Boolean).length;
    const total = Object.keys(requirements).length;
    
    if (completed >= 3) {
        completeStage(3, `¡Increíble! Tu layout tiene ${completed}/${total} características. 📐`);
    } else {
        showFeedback(3, `Mejora tu layout. Completados: ${completed}/${total}. ¡Usa más Flexbox! 📱`, 'error');
    }
}

// ETAPA 4: Animaciones
function checkStage4() {
    const workspace = document.getElementById('animationWorkspace');
    const content = workspace.textContent.toLowerCase();
    
    const requirements = {
        keyframes: content.includes('keyframes') || content.includes('animación'),
        transition: content.includes('transition') || content.includes('transición'),
        transform: content.includes('transform') || content.includes('rotate') || content.includes('scale'),
        hover: content.includes('hover') || content.includes('efecto'),
        animation: content.includes('animation') || content.includes('movimiento')
    };
    
    const completed = Object.values(requirements).filter(Boolean).length;
    const total = Object.keys(requirements).length;
    
    if (completed >= 3) {
        completeStage(4, `¡Espectacular! Tus animaciones tienen ${completed}/${total} efectos. ✨`);
    } else {
        showFeedback(4, `Añade más animaciones. Completados: ${completed}/${total}. ¡Dale vida a tu sitio! 🎭`, 'error');
    }
}

// ETAPA 5: JavaScript
function checkStage5() {
    const workspace = document.getElementById('jsWorkspace');
    const content = workspace.textContent.toLowerCase();
    
    const requirements = {
        counter: content.includes('contador') || content.includes('click') || content.includes('count'),
        random: content.includes('random') || content.includes('aleatorio') || content.includes('math.random'),
        validation: content.includes('validación') || content.includes('formulario') || content.includes('form'),
        toggle: content.includes('toggle') || content.includes('mostrar') || content.includes('ocultar'),
        event: content.includes('event') || content.includes('addeventlistener') || content.includes('onclick')
    };
    
    const completed = Object.values(requirements).filter(Boolean).length;
    const total = Object.keys(requirements).length;
    
    if (completed >= 3) {
        completeStage(5, `¡Magistral! Tu JavaScript tiene ${completed}/${total} funcionalidades. ⚡`);
        showCongratulations();
    } else {
        showFeedback(5, `Añade más interactividad. Completados: ${completed}/${total}. ¡Programa más funciones! 🚀`, 'error');
    }
}

// ===== GESTIÓN DE PROGRESO =====
function completeStage(stageNumber, message) {
    if (!completedStages.includes(stageNumber)) {
        completedStages.push(stageNumber);
        saveProgress();
        updateProgressBar();
        
        // Efecto de celebración
        celebrateCompletion();
    }
    
    showFeedback(stageNumber, message, 'success');
    updateStageButtons();
    
    // Auto-avanzar a la siguiente etapa después de 2 segundos
    if (stageNumber < totalStages) {
        setTimeout(() => {
            showStage(stageNumber + 1);
        }, 2000);
    }
}

function updateProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    const percentage = (completedStages.length / totalStages) * 100;
    
    progressFill.style.width = percentage + '%';
    progressText.textContent = `Progreso: ${completedStages.length}/${totalStages} etapas completadas`;
}

function showFeedback(stageNumber, message, type) {
    const feedback = document.getElementById(`feedback${stageNumber}`);
    
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
    feedback.style.display = 'block';
    
    // Ocultar feedback después de 5 segundos si es error
    if (type === 'error') {
        setTimeout(() => {
            feedback.style.display = 'none';
        }, 5000);
    }
}

// ===== EFECTOS VISUALES =====
function celebrateCompletion() {
    // Crear confeti simple
    for (let i = 0; i < 20; i++) {
        createConfetti();
    }
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = getRandomColor();
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.zIndex = '9999';
    confetti.style.borderRadius = '50%';
    
    document.body.appendChild(confetti);
    
    // Animar caída
    let position = -10;
    const animation = setInterval(() => {
        position += 5;
        confetti.style.top = position + 'px';
        
        if (position > window.innerHeight) {
            clearInterval(animation);
            document.body.removeChild(confetti);
        }
    }, 50);
}

function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ===== FELICITACIONES FINALES =====
function showCongratulations() {
    setTimeout(() => {
        document.querySelectorAll('.stage').forEach(stage => {
            stage.classList.remove('active');
        });
        
        document.getElementById('congratulations').style.display = 'block';
        
        // Efecto especial de celebración
        for (let i = 0; i < 50; i++) {
            setTimeout(() => createConfetti(), i * 100);
        }
    }, 3000);
}

// ===== REINICIO DEL DESAFÍO =====
function restartChallenge() {
    completedStages = [];
    currentStage = 1;
    
    // Limpiar áreas de trabajo
    document.querySelectorAll('.code-area').forEach(area => {
        area.innerHTML = '<p class="placeholder">Escribe tu código aquí...</p>';
    });
    
    // Ocultar feedback
    document.querySelectorAll('.feedback').forEach(feedback => {
        feedback.style.display = 'none';
    });
    
    // Ocultar congratulaciones
    document.getElementById('congratulations').style.display = 'none';
    
    // Reiniciar progreso
    updateProgressBar();
    showStage(1);
    saveProgress();
    
    showMessage('🔄 Desafío reiniciado. ¡Comienza de nuevo!', 'success');
}

// ===== PERSISTENCIA DE DATOS =====
function saveProgress() {
    localStorage.setItem('webChallengeProgress', JSON.stringify({
        completedStages: completedStages,
        currentStage: currentStage
    }));
}

function loadProgress() {
    const saved = localStorage.getItem('webChallengeProgress');
    if (saved) {
        const data = JSON.parse(saved);
        completedStages = data.completedStages || [];
        currentStage = data.currentStage || 1;
        updateProgressBar();
        updateStageButtons();
    }
}

// ===== UTILIDADES =====
function showMessage(message, type) {
    // Crear mensaje temporal
    const messageDiv = document.createElement('div');
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.padding = '1rem 2rem';
    messageDiv.style.borderRadius = '8px';
    messageDiv.style.zIndex = '10000';
    messageDiv.style.fontWeight = '600';
    messageDiv.textContent = message;
    
    if (type === 'success') {
        messageDiv.style.background = '#c6f6d5';
        messageDiv.style.color = '#22543d';
        messageDiv.style.border = '2px solid #48bb78';
    } else {
        messageDiv.style.background = '#fed7d7';
        messageDiv.style.color = '#742a2a';
        messageDiv.style.border = '2px solid #e53e3e';
    }
    
    document.body.appendChild(messageDiv);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        if (document.body.contains(messageDiv)) {
            document.body.removeChild(messageDiv);
        }
    }, 3000);
}

// ===== FUNCIONES ADICIONALES PARA ESTUDIANTES =====

// Función para que los estudiantes puedan editar las áreas de trabajo
function makeWorkspaceEditable() {
    document.querySelectorAll('.code-area').forEach(area => {
        area.contentEditable = true;
        area.style.border = '2px solid #4299e1';
        
        area.addEventListener('focus', function() {
            if (this.querySelector('.placeholder')) {
                this.innerHTML = '';
            }
        });
        
        area.addEventListener('blur', function() {
            if (this.textContent.trim() === '') {
                this.innerHTML = '<p class="placeholder">Escribe tu código aquí...</p>';
            }
        });
    });
}

// Activar edición al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    makeWorkspaceEditable();
});

// ===== CONSEJOS Y AYUDA =====
function showHint(stageNumber) {
    const hints = {
        1: "💡 Recuerda usar etiquetas semánticas como <article>, <h1>, <p>, <ol>, <img>, <a>",
        2: "💡 Experimenta con background-color, font-family, padding, margin, y :hover",
        3: "💡 Usa display: flex, justify-content, align-items, y box-shadow",
        4: "💡 Prueba @keyframes, transition, transform, y animation",
        5: "💡 Implementa addEventListener, getElementById, Math.random(), y toggle"
    };
    
    showMessage(hints[stageNumber] || "💡 ¡Sigue experimentando!", 'success');
}

// Añadir botones de ayuda
document.addEventListener('DOMContentLoaded', function() {
    for (let i = 1; i <= 5; i++) {
        const stage = document.getElementById(`stage${i}`);
        if (stage) {
            const hintButton = document.createElement('button');
            hintButton.textContent = '💡 Pista';
            hintButton.className = 'check-btn';
            hintButton.style.background = 'linear-gradient(135deg, #ffa726, #ff9800)';
            hintButton.style.marginRight = '1rem';
            hintButton.onclick = () => showHint(i);
            
            const checkButton = stage.querySelector('.check-btn');
            checkButton.parentNode.insertBefore(hintButton, checkButton);
        }
    }
});

console.log('🚀 Sistema de desafío web cargado correctamente');
console.log('📚 Los estudiantes pueden escribir directamente en las áreas de código');
console.log('🎯 El progreso se guarda automáticamente en el navegador');