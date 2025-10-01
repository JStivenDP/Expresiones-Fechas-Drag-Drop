document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-phone');
  const input = document.getElementById('phone');
  const result = document.getElementById('result-phone');

  const phoneRegex = /^(?=(?:.*\d){7,})\+?[\d\s\-()]{7,20}$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if(!val){
      showResult('Introduce un número.', false);
      return;
    }
    if(phoneRegex.test(val)){
      showResult('Número válido ✅', true);
    } else {
      showResult('Número inválido ❌. Asegúrate de tener al menos 7 dígitos y usar solo caracteres permitidos.', false);
    }
  });

  function showResult(msg, ok){
    result.style.display = 'block';
    result.textContent = msg;
    result.className = 'result ' + (ok ? 'ok' : 'bad');
  }
});
