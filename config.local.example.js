# Salin file ini menjadi config.local.js, lalu isi API key milikmu.
# config.local.js diabaikan oleh git dan tidak boleh dibagikan.

window.NIHONGO_AI_CONFIG = {
  provider: 'gemini',            // gemini | groq | openrouter | ollama
  model: 'gemini-3.1-flash-lite', // sesuaikan dengan model yang tersedia
  key: 'ISI_API_KEY_DI_SINI',
  base: '',
  level: 'N5',
  topic: 'Perkenalan'
};
