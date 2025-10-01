document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-pass');
  const input = document.getElementById('password');
  const result = document.getElementById('result-pass');

  const passRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    if(!val){
      showResult('Introduce una contraseña.', false);
      return;
    }
    if(passRegex.test(val)){
      showResult('Contraseña segura ✅', true);
    } else {
      showResult('Contraseña débil ❌. Debe tener al menos 8 caracteres, 1 mayúscula y 1 número.', false);
    }
  });

  function showResult(msg, ok){
    result.style.display = 'block';
    result.textContent = msg;
    result.className = 'result ' + (ok ? 'ok' : 'bad');
  }
});
