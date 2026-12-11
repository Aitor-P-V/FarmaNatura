/* ==========================================================================
   MÓDULO PRINCIPAL: ACCESIBILIDAD, COLAPSO, NAVEGACIÓN Y FORMULARIO (js/main.js)
   ========================================================================== */

const STORAGE_KEYS = {
  theme: 'farmanatura_theme',
  fontScale: 'farmanatura_font_scale'
};

let currentFontScale = 1.0;

// Referencias a controles de vista y colapso
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const fontIncreaseBtn = document.getElementById('font-increase-btn');
const fontDecreaseBtn = document.getElementById('font-decrease-btn');
const toggleNavBtn = document.getElementById('toggle-nav-btn');
const mainNav = document.getElementById('main-nav');
const toggleCartBtn = document.getElementById('toggle-cart-btn');
const cartBody = document.getElementById('cart-body');
const toggleAiBtn = document.getElementById('toggle-ai-btn');
const aiBody = document.getElementById('ai-body');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id], aside section[id]');

// Referencias al formulario de pedido / consulta
const orderForm = document.getElementById('order-form');
const nameInput = document.getElementById('customer-name');
const emailInput = document.getElementById('customer-email');
const phoneInput = document.getElementById('customer-phone');
const typeSelect = document.getElementById('inquiry-type');
const formFeedback = document.getElementById('form-feedback');

/* --------------------------------------------------------------------------
   1. MODO OSCURO / CLARO Y TAMAÑO DE FUENTE
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  }

  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch (_) {
    // Ignorar errores de almacenamiento si el navegador restringe localStorage
  }
}

function applyFontScale(scale) {
  const clamped = Math.min(1.25, Math.max(0.875, Number(scale.toFixed(3))));
  currentFontScale = clamped;
  document.documentElement.style.setProperty('--font-scale', String(currentFontScale));

  try {
    localStorage.setItem(STORAGE_KEYS.fontScale, String(currentFontScale));
  } catch (_) {
    // Ignorar errores de almacenamiento
  }
}

function initPreferences() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      applyTheme(savedTheme);
    }

    const savedScale = parseFloat(localStorage.getItem(STORAGE_KEYS.fontScale));
    if (!Number.isNaN(savedScale)) {
      applyFontScale(savedScale);
    }
  } catch (_) {
    applyFontScale(1.0);
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isCurrentlyDark ? 'light' : 'dark');
  });
}

if (fontIncreaseBtn) {
  fontIncreaseBtn.addEventListener('click', () => {
    applyFontScale(currentFontScale + 0.0625);
  });
}

if (fontDecreaseBtn) {
  fontDecreaseBtn.addEventListener('click', () => {
    applyFontScale(currentFontScale - 0.0625);
  });
}

/* --------------------------------------------------------------------------
   2. CONTROLES DE COLAPSO / MINIMIZADO
   -------------------------------------------------------------------------- */
function setupCollapseToggle(button, targetElement, expandedLabel, collapsedLabel) {
  if (!button || !targetElement) return;

  button.addEventListener('click', () => {
    const isCurrentlyExpanded = button.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isCurrentlyExpanded;

    button.setAttribute('aria-expanded', String(nextExpanded));
    targetElement.classList.toggle('is-collapsed', !nextExpanded);
    button.textContent = nextExpanded ? expandedLabel : collapsedLabel;
  });
}

setupCollapseToggle(toggleNavBtn, mainNav, 'Menú', 'Abrir menú');
setupCollapseToggle(toggleCartBtn, cartBody, 'Minimizar', 'Desplegar');
setupCollapseToggle(toggleAiBtn, aiBody, 'Minimizar', 'Desplegar');

/* --------------------------------------------------------------------------
   3. INDICADOR DE SECCIÓN ACTIVA EN NAVEGACIÓN
   -------------------------------------------------------------------------- */
function setActiveNavLink(sectionId) {
  navLinks.forEach((link) => {
    const hrefId = link.getAttribute('href')?.replace('#', '');
    link.classList.toggle('active', hrefId === sectionId);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href')?.replace('#', '');
    if (targetId) {
      setActiveNavLink(targetId);
    }
  });
});

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavLink(entry.target.id);
        }
      });
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   4. VALIDACIÓN EN TIEMPO REAL DEL FORMULARIO
   -------------------------------------------------------------------------- */
function setFieldState(input, errorEl, isValid, message) {
  if (!input || !errorEl) return isValid;

  input.classList.toggle('is-valid', isValid);
  input.classList.toggle('is-invalid', !isValid);
  errorEl.textContent = isValid ? '' : message;
  return isValid;
}

function validateName() {
  const errorEl = document.getElementById('error-name');
  const value = nameInput.value.trim();

  if (value.length < 3) {
    return setFieldState(nameInput, errorEl, false, 'Introduce tu nombre completo (mínimo 3 caracteres).');
  }
  return setFieldState(nameInput, errorEl, true, '');
}

function validateEmail() {
  const errorEl = document.getElementById('error-email');
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailPattern.test(value)) {
    return setFieldState(emailInput, errorEl, false, 'Introduce un correo electrónico válido (ej. nombre@dominio.com).');
  }
  return setFieldState(emailInput, errorEl, true, '');
}

function validatePhone() {
  const errorEl = document.getElementById('error-phone');
  const value = phoneInput.value.trim();
  const phonePattern = /^[0-9]{9}$/;

  if (!phonePattern.test(value)) {
    return setFieldState(phoneInput, errorEl, false, 'El teléfono debe contener exactamente 9 dígitos numéricos.');
  }
  return setFieldState(phoneInput, errorEl, true, '');
}

function validateType() {
  const errorEl = document.getElementById('error-type');
  if (!typeSelect.value) {
    return setFieldState(typeSelect, errorEl, false, 'Selecciona un tipo de solicitud en el desplegable.');
  }
  return setFieldState(typeSelect, errorEl, true, '');
}

if (nameInput) nameInput.addEventListener('input', validateName);
if (emailInput) emailInput.addEventListener('input', validateEmail);
if (phoneInput) phoneInput.addEventListener('input', validatePhone);
if (typeSelect) typeSelect.addEventListener('change', validateType);

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameOk = validateName();
    const isEmailOk = validateEmail();
    const isPhoneOk = validatePhone();
    const isTypeOk = validateType();

    formFeedback.className = 'form-feedback';

    if (!(isNameOk && isEmailOk && isPhoneOk && isTypeOk)) {
      formFeedback.classList.add('error');
      formFeedback.textContent = 'Revisa los campos marcados en rojo antes de enviar tu solicitud.';
      return;
    }

    const selectedText = typeSelect.options[typeSelect.selectedIndex].text;
    formFeedback.classList.add('success');
    formFeedback.textContent = `Solicitud registrada correctamente para ${nameInput.value.trim()} (${selectedText}). Te responderemos en breve.`;
    orderForm.reset();

    [nameInput, emailInput, phoneInput, typeSelect].forEach((el) => {
      el.classList.remove('is-valid', 'is-invalid');
    });
  });
}

// Arranque inicial
initPreferences();