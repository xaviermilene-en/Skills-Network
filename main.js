// ==========================================================
// PASSO 12: NAVBAR - Sombra ao rolar + Menu Mobile
// ==========================================================
const navbar = document.querySelector('.navbar');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');

// Adiciona classe 'scrolled' quando o usuário rola a página além de 20px
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Abre e fecha o menu mobile ao clicar no botão hambúrguer
hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

// Garante o fechamento automático do menu quando o usuário escolhe um link interno
navLinks.querySelectorAll('.navbar_link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
});

// ==========================================================
// PASSO 12: ANIMAÇÃO DOS NÚMEROS (Contador Incremental)
// ==========================================================
/**
 * Anima um número do valor 0 até o valor alvo.
 * @param {HTMLElement} el - O elemento HTML que contém o número
 * @param {number} target - O valor numérico final a ser atingido
 * @param {number} duration - Duração total do efeito em milissegundos
 */
function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16); // Baseado na taxa de ~60 quadros por segundo
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start);
        }
    }, 16);
}

// ==========================================================
// PASSO 12: INTERSECTION OBSERVER (Gatilhos de Entrada de Elementos)
// ==========================================================
// O Intersection Observer monitora e detecta elementos que entram na Viewport ativa.
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Adiciona classe CSS para ativar transições de fade-in/subida
            entry.target.classList.add('visible');

            // Caso o elemento visível seja o número de estatística, inicia a contagem animada
            if (entry.target.classList.contains('stat-card_number')) {
                const target = parseInt(entry.target.dataset.target, 10);
                animateCounter(entry.target, target);
            }
            // Cancela a observação após a execução para prevenir re-execuções desnecessárias
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2,     // Dispara o gatilho quando 20% do elemento estiver visível na janela
    rootMargin: "0px 0px 50px 0px"
});

// Inicializa a observação automática em todas as estruturas dinâmicas definidas
document.querySelectorAll('.feature-card, .stat-card_number, .split-section').forEach(el => {
    observer.observe(el);
});