/* Conta e sincronização. O aparelho sempre guarda primeiro; a internet é a segunda cópia.
   O app liga isto com Nuvem.ligar({ ler, receber, entrou, saiu, mudou }). */
(function () {
  const SDK = "https://www.gstatic.com/firebasejs/13.5.1/", cfg = window.FIREBASE;
  const ativo = !!(cfg && cfg.apiKey && cfg.projectId && /^https?:$/.test(location.protocol));
  const ESPERA = 30e3, LIMITE = 120e3;  // grava 30 s depois da última resposta, ou a cada 2 min de estudo seguido
  let app, au, fs, auth, db, user = null, gancho, carregando, rodando = null, denovo = false, relogio, desde = 0, pendente = false, ultima = 0, aqui = false;
  const Nuvem = window.Nuvem = { ativo, pronta: false, falhou: false, estado: "parado", ligar, abrir, entrarGoogle, entrar, criar, esqueci, sair, apagar, mudou, sincronizar, erro, get ultima() { return ultima; }, get pendente() { return pendente; }, get senha() { return !!user && !user.providerData.some(p => p.providerId === "google.com"); } };
  const estado = e => { if (Nuvem.estado !== e) { Nuvem.estado = e; gancho.mudou(); } };

  function ligar(g) {
    gancho = g; if (!ativo) return;
    addEventListener("online", () => { if (user) sincronizar(); else if (Nuvem.falhou && gancho.conta()) abrir(); });
    addEventListener("offline", () => user && estado("offline"));
    document.addEventListener("visibilitychange", () => { if (!user) return; if (document.hidden ? pendente : Date.now() - ultima > LIMITE) sincronizar(); });
    if (gancho.conta()) abrir();
  }
  // Só baixa o Firebase quando a pessoa tem conta ou abre a tela de entrar.
  function abrir() {
    if (!ativo || carregando) return carregando;
    Nuvem.falhou = false;
    return carregando = Promise.all(["app", "auth", "firestore-lite"].map(m => import(SDK + "firebase-" + m + ".js"))).then(m => {
      [app, au, fs] = m; const a = app.initializeApp(cfg); auth = au.getAuth(a); db = fs.getFirestore(a); auth.languageCode = "pt-BR"; Nuvem.pronta = true;
      au.onAuthStateChanged(auth, async u => {
        const antes = user; user = u;
        if (u) { if (!antes || antes.uid !== u.uid) { const minha = aqui; aqui = false; await gancho.entrou({ uid: u.uid, nome: u.displayName || "", email: u.email || "" }, minha); } }
        else { clearTimeout(relogio); pendente = false; Nuvem.estado = "parado"; gancho.saiu(); gancho.mudou(); }
      });
    }).catch(() => { carregando = null; Nuvem.falhou = true; if (gancho.conta()) Nuvem.estado = "offline"; gancho.mudou(); });
  }

  const ref = uid => fs.doc(db, "progresso", uid);
  function sincronizar() {              // devolve true se a internet ficou igual ao aparelho
    if (!user) return Promise.resolve(false);
    if (rodando) { denovo = true; return rodando; }
    clearTimeout(relogio); relogio = 0;
    return rodando = (async () => {
      const uid = user.uid; estado("enviando");
      try {
        do {
          denovo = false; pendente = false; desde = 0; let junto;
          await fs.runTransaction(db, async tx => {
            const d = await tx.get(ref(uid)), tinha = d.exists() ? d.data().dados : ""; let la = null;
            try { la = JSON.parse(tinha); } catch (x) { /* primeira vez */ }
            junto = Nucleo.juntar(Nucleo.forma(la), gancho.ler()); const t = Nucleo.texto(junto);
            if (t !== tinha) tx.set(ref(uid), { v: 1, dados: t, em: fs.serverTimestamp() });
          });
          if (!user || user.uid !== uid) return false;
          gancho.receber(junto);
        } while (denovo);
        ultima = Date.now(); estado("salvo"); return true;
      } catch (x) {
        if (!user || user.uid !== uid) return false;
        console.warn("Progresso não enviado:", x && x.code); pendente = true; estado(!navigator.onLine || (x && /unavailable|deadline|network/.test(x.code)) ? "offline" : "erro"); agendar(LIMITE); return false;
      } finally { rodando = null; }
    })();
  }
  function agendar(ms) { clearTimeout(relogio); relogio = setTimeout(sincronizar, ms); }
  function mudou() {
    if (!user) return; pendente = true; desde = desde || Date.now();
    if (!rodando && Nuvem.estado !== "erro") agendar(Math.max(0, Math.min(ESPERA, desde + LIMITE - Date.now()))); else if (rodando) denovo = true;
    if (Nuvem.estado === "salvo") estado("pendente");
  }

  const comigo = async f => { aqui = true; try { return await f(); } catch (x) { aqui = false; throw x; } };
  function google() { const p = new au.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); return p; }
  function entrarGoogle() { return comigo(() => au.signInWithPopup(auth, google())); }
  function entrar(email, senha) { return comigo(() => au.signInWithEmailAndPassword(auth, email, senha)); }
  function criar(email, senha) { return comigo(async () => { const c = await au.createUserWithEmailAndPassword(auth, email, senha); au.sendEmailVerification(c.user).catch(() => {}); return c; }); }
  function esqueci(email) { return au.sendPasswordResetEmail(auth, email); }
  function sair() { return au.signOut(auth); }
  async function apagar(senha) {        // confirma quem é antes, para nunca apagar pela metade
    const u = user;
    if (Nuvem.senha) await au.reauthenticateWithCredential(u, au.EmailAuthProvider.credential(u.email, senha)); else await au.reauthenticateWithPopup(u, google());
    clearTimeout(relogio); if (rodando) await rodando; clearTimeout(relogio);
    await fs.deleteDoc(ref(u.uid)); await au.deleteUser(u);
  }

  function erro(x) {
    const c = (x && x.code || "").replace("auth/", "");
    return { "popup-closed-by-user": "", "cancelled-popup-request": "", "user-cancelled": "",
      "popup-blocked": "O navegador bloqueou a janela do Google. Libere os pop-ups deste site ou entre com e-mail e senha.",
      "invalid-credential": "E-mail ou senha não conferem.", "wrong-password": "E-mail ou senha não conferem.", "user-not-found": "E-mail ou senha não conferem.",
      "email-already-in-use": "Já existe uma conta com este e-mail. Use Entrar.", "invalid-email": "Confira o e-mail digitado.", "weak-password": "Use uma senha com pelo menos 8 caracteres.", "password-does-not-meet-requirements": "Use uma senha com pelo menos 8 caracteres.",
      "account-exists-with-different-credential": "Este e-mail já tem conta com outra forma de entrar.", "user-mismatch": "Escolha a mesma conta que está aberta aqui.", "too-many-requests": "Muitas tentativas seguidas. Espere alguns minutos.", "network-request-failed": "Sem conexão com a internet. Tente de novo.",
      "user-disabled": "Esta conta está desativada.", "unauthorized-domain": "Este endereço ainda não foi autorizado no Firebase.", "configuration-not-found": "O login ainda não foi ativado no Firebase.", "operation-not-allowed": "Esta forma de entrar ainda não foi ativada no Firebase." }[c] ?? "Não deu certo agora. Tente de novo em instantes.";
  }
})();
