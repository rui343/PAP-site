// Autenticação de contas e armazenamento das medições da MAIA no Cloud Firestore.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  createUserWithEmailAndPassword, getAuth, onAuthStateChanged, updateProfile,
  sendPasswordResetEmail, signInWithEmailAndPassword, signOut
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {
  collection, doc, getDoc, getDocs, getFirestore, limit, orderBy,
  query, serverTimestamp, setDoc, writeBatch
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

export function initializeMAIAFirebase() {
  const screen = document.documentElement;
  const form = document.querySelector('#auth-form');
  const emailInput = document.querySelector('#auth-email');
  const passwordInput = document.querySelector('#auth-password');
  const confirmInput = document.querySelector('#auth-confirm');
  const confirmWrap = document.querySelector('#auth-confirm-wrap');
  const profileWrap = document.querySelector('#auth-profile-wrap');
  const nameInput = document.querySelector('#auth-name');
  const phoneInput = document.querySelector('#auth-phone');
  const apiaryNameInput = document.querySelector('#auth-apiary-name');
  const apiaryLocationInput = document.querySelector('#auth-apiary-location');
  const status = document.querySelector('#auth-status');
  const submit = document.querySelector('#auth-submit');
  const loginMode = document.querySelector('#auth-mode-login');
  const registerMode = document.querySelector('#auth-mode-register');
  let mode = 'login';
  let currentUser = null;
  let dbState = 'unverified';
  document.querySelectorAll('[data-password-toggle]').forEach(button => {
    const input = document.getElementById(button.dataset.passwordToggle);
    if (!input) return;
    button.addEventListener('click', () => {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      const label = visible ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(visible));
      input.focus({ preventScroll: true });
    });
  });
  const configReady = ['apiKey', 'authDomain', 'projectId', 'appId'].every(key => {
    const value = String(firebaseConfig[key] || '');
    return value && !value.includes('COLOCA_AQUI');
  });

  const message = (text, kind = '') => {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('error', kind === 'error');
    status.classList.toggle('success', kind === 'success');
  };
  const setMode = next => {
    mode = next;
    const registering = mode === 'register';
    document.querySelector('#auth-title').textContent = registering ? 'Criar conta MAIA' : 'Entra na tua conta';
    document.querySelector('.auth-intro').textContent = registering ? 'Cria uma conta para guardar e consultar as tuas medições.' : 'Acede ao painel e às medições das tuas colmeias.';
    submit.textContent = registering ? 'Criar conta' : 'Iniciar sessão';
    loginMode.classList.toggle('active', !registering);
    registerMode.classList.toggle('active', registering);
    profileWrap.hidden = !registering;
    nameInput.required = registering;
    confirmWrap.hidden = !registering;
    confirmInput.required = registering;
    passwordInput.autocomplete = registering ? 'new-password' : 'current-password';
    document.querySelector('#auth-reset').hidden = registering;
    message(registering ? 'Usa pelo menos 6 caracteres na palavra-passe.' : 'Inicia sessão para continuar.');
  };
  const friendlyError = error => {
    const known = {
      'auth/email-already-in-use': 'Este email já tem uma conta.',
      'auth/invalid-email': 'O endereço de email não é válido.',
      'auth/invalid-credential': 'Email ou palavra-passe incorretos.',
      'auth/user-not-found': 'Não existe uma conta com este email.',
      'auth/wrong-password': 'Email ou palavra-passe incorretos.',
      'auth/weak-password': 'A palavra-passe deve ter pelo menos 6 caracteres.',
      'auth/too-many-requests': 'Foram feitas demasiadas tentativas. Tenta novamente mais tarde.',
      'auth/network-request-failed': 'Sem ligação à Internet. Verifica a rede e tenta novamente.',
      'auth/operation-not-allowed': 'Ativa o método Email/palavra-passe nas definições do Firebase Authentication.',
      'auth/unauthorized-domain': 'Adiciona o domínio deste site aos domínios autorizados do Firebase Authentication.'
    };
    return known[error?.code] || error?.message || 'Ocorreu um erro. Tenta novamente.';
  };

  if (!configReady) {
    screen.dataset.authState = 'setup';
    message('Configura firebase-config.js com os dados da tua app Firebase.');
    return {
      isConfigured: () => false,
      getCurrentUser: () => null,
      getDbStateLabel: () => 'Não configurada',
      signOut: async () => {},
      testConnection: async () => { throw new Error('Configura primeiro a app Firebase.'); },
      getMeasurements: async () => [],
      saveMeasurements: async () => {}
    };
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const api = {
    isConfigured: () => true,
    getCurrentUser: () => currentUser,
    async getUserData() {
      if (!currentUser) return {};
      try {
        const snapshot = await getDoc(doc(db, 'users', currentUser.uid));
        dbState = 'online';
        return snapshot.exists() ? snapshot.data() : {};
      } catch (error) { dbState = 'error'; throw error; }
    },
    async saveUserProfile(profile) {
      if (!currentUser) throw new Error('Inicia sessão para editar o teu perfil.');
      const cleanProfile = {
        fullName: String(profile?.fullName || '').trim(),
        phone: String(profile?.phone || '').trim(),
        apiaryName: String(profile?.apiaryName || '').trim(),
        apiaryLocation: String(profile?.apiaryLocation || '').trim()
      };
      if (!cleanProfile.fullName) throw new Error('Indica o teu nome completo.');
      try {
        await setDoc(doc(db, 'users', currentUser.uid), {
          profile: cleanProfile,
          updatedAt: serverTimestamp()
        }, { merge: true });
        try { await updateProfile(currentUser, { displayName: cleanProfile.fullName }); }
        catch (error) { console.warn('O perfil MAIA foi guardado, mas o nome da conta Firebase não foi atualizado:', error); }
        dbState = 'online';
        window.dispatchEvent(new CustomEvent('maia:profile-updated', { detail: { profile: cleanProfile } }));
        return cleanProfile;
      } catch (error) { dbState = 'error'; throw error; }
    },
    getDbStateLabel: () => dbState === 'online' ? 'Ligada' : dbState === 'error' ? 'Erro de ligação' : 'Configurada · por testar',
    signOut: () => signOut(auth),
    async testConnection() {
      if (!currentUser) throw new Error('Inicia sessão primeiro.');
      try {
        await getDoc(doc(db, 'users', currentUser.uid));
        dbState = 'online';
        return true;
      } catch (error) { dbState = 'error'; throw error; }
    },
    async getMeasurements(maxRecords = 4000) {
      if (!currentUser) throw new Error('Inicia sessão primeiro.');
      try {
        const source = collection(db, 'users', currentUser.uid, 'measurements');
        const result = await getDocs(query(source, orderBy('measuredAt', 'desc'), limit(Math.min(4000, maxRecords))));
        dbState = 'online';
        return result.docs.map(item => ({ ...item.data(), id: item.id })).reverse();
      } catch (error) { dbState = 'error'; throw error; }
    },
    async saveMeasurements(records) {
      if (!currentUser) throw new Error('Inicia sessão primeiro.');
      try {
        for (let offset = 0; offset < records.length; offset += 400) {
          const batch = writeBatch(db);
          for (const record of records.slice(offset, offset + 400)) {
            const date = new Date(record.measuredAt);
            const timestamp = Number.isFinite(date.getTime()) ? date.toISOString() : new Date().toISOString();
            const hiveKey = encodeURIComponent(String(record.hiveId || 'sem-colmeia')).replaceAll('%', '_');
            const safeDate = Number.isFinite(date.getTime()) ? date.getTime() : Date.now();
            const ref = doc(db, 'users', currentUser.uid, 'measurements', `${hiveKey}_${safeDate}`);
            batch.set(ref, { ...record, measuredAt: timestamp, storedAt: serverTimestamp() });
          }
          await batch.commit();
        }
        dbState = 'online';
      } catch (error) { dbState = 'error'; throw error; }
    },
    async saveKnowledgeAssessment(result) {
      if (!currentUser) throw new Error('Inicia sessão para guardar o resultado na tua conta.');
      try {
        await setDoc(doc(db, 'users', currentUser.uid), {
          knowledgeAssessment: result,
          updatedAt: serverTimestamp()
        }, { merge: true });
        dbState = 'online';
      } catch (error) { dbState = 'error'; throw error; }
    }
  };
  window.MAIAFirebase = api;

  loginMode.addEventListener('click', () => setMode('login'));
  registerMode.addEventListener('click', () => setMode('register'));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const fullName = nameInput.value.trim();
    if (mode === 'register' && !fullName) {
      message('Indica o teu nome completo para criar a conta.', 'error');
      nameInput.focus();
      return;
    }
    if (mode === 'register' && password !== confirmInput.value) {
      message('As palavras-passe não coincidem.', 'error');
      confirmInput.focus();
      return;
    }
    submit.disabled = true;
    message(mode === 'register' ? 'A criar a conta…' : 'A iniciar sessão…');
    try {
      if (mode === 'register') {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const profile = {
          fullName,
          phone: phoneInput.value.trim(),
          apiaryName: apiaryNameInput.value.trim(),
          apiaryLocation: apiaryLocationInput.value.trim()
        };
        await updateProfile(credential.user, { displayName: fullName });
        try {
          await setDoc(doc(db, 'users', credential.user.uid), {
            profile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          }, { merge: true });
          dbState = 'online';
          window.dispatchEvent(new CustomEvent('maia:profile-updated', { detail: { profile } }));
        } catch (profileError) {
          dbState = 'error';
          message('A conta foi criada, mas não foi possível guardar os dados do perfil no Firestore. Verifica as regras da base de dados.', 'error');
          console.error('Erro ao guardar o perfil MAIA:', profileError);
        }
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) { message(friendlyError(error), 'error'); }
    finally { submit.disabled = false; }
  });
  document.querySelector('#auth-reset').addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if (!email) { message('Escreve o email da tua conta para receberes a ligação de recuperação.', 'error'); emailInput.focus(); return; }
    try {
      await sendPasswordResetEmail(auth, email);
      message('Se existir uma conta para esse email, receberás uma mensagem para redefinir a palavra-passe.', 'success');
    } catch (error) { message(friendlyError(error), 'error'); }
  });

  onAuthStateChanged(auth, user => {
    currentUser = user;
    screen.dataset.authState = user ? 'signed-in' : 'signed-out';
    if (user) message(`Sessão iniciada como ${user.email || 'utilizador MAIA'}.`, 'success');
    else message('Inicia sessão para continuar.');
    window.dispatchEvent(new CustomEvent('maia:auth-state', { detail: { user } }));
  }, error => {
    screen.dataset.authState = 'error';
    message(friendlyError(error), 'error');
  });
  return api;
}
