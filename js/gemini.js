/* ==========================================================================
   MÓDULO DE INTEGRACIÓN CON GEMINI API (js/gemini.js)
   ========================================================================== */


  const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
const GEMINI_KEY_STORAGE = 'farmanatura_gemini_api_key';

const aiForm = document.getElementById('ai-form');
const aiPromptInput = document.getElementById('ai-prompt');
const aiSubmitBtn = document.getElementById('ai-submit-btn');
const aiStatusEl = document.getElementById('ai-status');
const aiResponseEl = document.getElementById('ai-response');
const aiBodyEl = document.getElementById('ai-body');

// Campo opcional para guardar la API key en localStorage desde la propia interfaz
let apiKeyInput = null;

function createApiKeyControl() {
  if (!aiForm || !aiPromptInput) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'form-field';

  const label = document.createElement('label');
  label.setAttribute('for', 'gemini-api-key');
  label.textContent = 'Clave de API de Gemini (opcional, guardada en tu navegador)';

  const input = document.createElement('input');
  input.type = 'password';
  input.id = 'gemini-api-key';
  input.name = 'geminiApiKey';
  input.placeholder = 'AIzaSy...';
  input.autocomplete = 'off';

  try {
    const savedKey = localStorage.getItem(GEMINI_KEY_STORAGE);
    if (savedKey) {
      input.value = savedKey;
    }
  } catch (_) {
    // Ignorar restricciones de almacenamiento
  }

  input.addEventListener('change', () => {
    try {
      const cleanKey = input.value.trim();
      if (cleanKey) {
        localStorage.setItem(GEMINI_KEY_STORAGE, cleanKey);
      } else {
        localStorage.removeItem(GEMINI_KEY_STORAGE);
      }
    } catch (_) {
      // Ignorar restricciones de almacenamiento
    }
  });

  wrapper.appendChild(label);
  wrapper.appendChild(input);
  aiForm.insertBefore(wrapper, aiSubmitBtn);
  apiKeyInput = input;
}

function getApiKey() {
  if (apiKeyInput && apiKeyInput.value.trim()) {
    return apiKeyInput.value.trim();
  }
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim();
  } catch (_) {
    return '';
  }
}

function setAiStatus(message, isError = false) {
  if (!aiStatusEl) return;
  aiStatusEl.textContent = message;
  aiStatusEl.classList.toggle('error', isError);
}

function extractGeminiText(data) {
  const candidates = data?.candidates;
  if (!Array.isArray(candidates) || candidates.length === 0) {
    return '';
  }
  const parts = candidates[0]?.content?.parts;
  if (!Array.isArray(parts)) {
    return '';
  }
  return parts
    .map((part) => (typeof part.text === 'string' ? part.text : ''))
    .join('\n')
    .trim();
}

async function askGeminiRoutine(userQuery) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error(
      'Falta configurar la clave de Gemini API. Introduce tu API key en el campo superior para realizar consultas en vivo.'
    );
  }

  const systemInstruction =
    'Eres un asistente orientativo de la parafarmacia FarmaNatura. Responde en español de forma clara, breve y estructurada sobre rutinas de cuidado personal, dermocosmética, higiene y bienestar general. Nunca diagnostiques enfermedades ni prescribas medicamentos, y recuerda siempre consultar con un farmacéutico o profesional sanitario.';

  const endpoint = `${GEMINI_API_URL}?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemInstruction }]
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: userQuery }]
        }
      ],
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 450
      }
    })
  });

  if (!response.ok) {
    let detail = '';
    try {
      const errorPayload = await response.json();
      detail = errorPayload?.error?.message || '';
    } catch (_) {
      // Sin cuerpo JSON legible
    }
    throw new Error(
      `La API de Gemini devolvió un error (${response.status})${detail ? `: ${detail}` : '.'}`
    );
  }

  const data = await response.json();
  const replyText = extractGeminiText(data);

  if (!replyText) {
    throw new Error('La respuesta de Gemini llegó vacía. Inténtalo de nuevo con otra consulta.');
  }

  return replyText;
}

if (aiForm && aiPromptInput && aiSubmitBtn) {
  createApiKeyControl();

  aiForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const promptText = aiPromptInput.value.trim();
    if (!promptText) {
      setAiStatus('Escribe una pregunta o rutina antes de consultar.', true);
      aiPromptInput.focus();
      return;
    }

    aiSubmitBtn.disabled = true;
    setAiStatus('Consultando con el asistente de FarmaNatura...', false);
    if (aiResponseEl) {
      aiResponseEl.textContent = '';
    }

    try {
      const answer = await askGeminiRoutine(promptText);
      if (aiResponseEl) {
        aiResponseEl.textContent = answer;
      }
      setAiStatus('Orientación generada correctamente.', false);
    } catch (error) {
      setAiStatus(
        error instanceof Error ? error.message : 'Ha ocurrido un error inesperado al consultar la API.',
        true
      );
    } finally {
      aiSubmitBtn.disabled = false;
    }
  });
}