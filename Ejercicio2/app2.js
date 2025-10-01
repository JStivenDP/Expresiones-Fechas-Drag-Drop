document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-url');
  const input = document.getElementById('url');
  const result = document.getElementById('result-url');

  const urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9\-]+\.[a-zA-Z]{2,}([\/\w\-.?=&%#]*)?$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if(!val){
      showResult('Introduce una URL.', false);
      return;
    }
    if(urlRegex.test(val)){
      showResult('URL válida ✅', true);
    } else {
      showResult('URL inválida ❌. Asegúrate del formato correcto (ej: https://ejemplo.com).', false);
    }
  });

  function showResult(msg, ok){
    result.style.display = 'block';
    result.textContent = msg;
    result.className = 'result ' + (ok ? 'ok' : 'bad');
  }
});
