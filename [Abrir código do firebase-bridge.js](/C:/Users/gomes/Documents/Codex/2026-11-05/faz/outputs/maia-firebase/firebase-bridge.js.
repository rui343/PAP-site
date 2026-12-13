// Ponte entre a interface e o SDK Firebase.
// Este ficheiro é carregado como módulo para resolver imports relativos ao próprio URL,
// sem depender da origem da página que o está a pré-visualizar.
const status = document.querySelector('#auth-status');
const screen = document.documentElement;

window.MAIAFirebaseReady = import('./firebase.js')
  .then(({ initializeMAIAFirebase }) => initializeMAIAFirebase())
  .then(api => {
    window.MAIAFirebase = api;
    if (!api.isConfigured()) {
      screen.dataset.authState = 'setup';
      if (status) {
        status.textContent = 'Configura firebase-config.js e ativa Email/palavra-passe no Firebase.';
        status.classList.add('error');
      }
      document.querySelectorAll('#auth-form input, #auth-submit, #auth-reset').forEach(element => { element.disabled = true; });
    }
    return api;
  })
  .catch(error => {
    screen.dataset.authState = 'error';
    if (status) {
      status.textContent = `Não foi possível iniciar o Firebase: ${error.message}`;
      status.classList.add('error');
    }
    return null;
  });
