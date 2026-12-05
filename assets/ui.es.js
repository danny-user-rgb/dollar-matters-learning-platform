/* Spanish interface layer. Translates every piece of on-screen text, including text the pages add later. */
(function () {
  var X = {
    /* shared */
    'Dollar Matters home': 'Inicio | Dollar Matters', 'Dollar Matters log in': 'Iniciar sesión | Dollar Matters',
    'Dollar Matters reset password': 'Restablecer contraseña | Dollar Matters',
    'Dollar Matters learn library': 'Biblioteca de lecciones | Dollar Matters',
    'Choose a new password | Dollar Matters': 'Elige una nueva contraseña | Dollar Matters',
    'Progress | Dollar Matters': 'Progreso | Dollar Matters', 'Settings | Dollar Matters': 'Ajustes | Dollar Matters',
    'Weak spots | Dollar Matters': 'Puntos débiles | Dollar Matters',
    'Main': 'Principal', 'Breadcrumb': 'Ruta de navegación', 'Home': 'Inicio', 'Learn': 'Aprender', 'Practice': 'Práctica',
    'Progress': 'Progreso', 'Settings': 'Ajustes', 'Log out': 'Cerrar sesión', 'Privacy': 'Privacidad', 'Terms': 'Términos',
    'Accessibility': 'Accesibilidad',
    /* login, sign up, reset */
    'First name': 'Nombre', 'Your first name': 'Tu nombre', 'Email': 'Correo electrónico', 'Password': 'Contraseña',
    'Forgot password?': '¿Olvidaste tu contraseña?', 'At least 8 characters': 'Al menos 8 caracteres', 'Log in': 'Iniciar sesión',
    'New here?': '¿Eres nuevo?', 'Create an account': 'Crear una cuenta', 'Create account': 'Crear cuenta',
    'Already have an account?': '¿Ya tienes una cuenta?', 'One moment': 'Un momento',
    'Demo mode: accounts on this copy of the site are saved in this browser only. See the README to turn on real accounts.': 'Modo de demostración: las cuentas de esta copia del sitio se guardan solo en este navegador. Consulta el README para activar cuentas reales.',
    'Questions? Email hello@dollarmatters.org': '¿Preguntas? Escribe a hello@dollarmatters.org',
    "Enter the email you signed up with and we'll send you a link to reset your password.": 'Escribe el correo con el que te registraste y te enviaremos un enlace para restablecer tu contraseña.',
    'Send reset link': 'Enviar enlace', 'Check your email': 'Revisa tu correo',
    "If there's an account for that email, we just sent a link to reset your password. It may take a minute to arrive.": 'Si existe una cuenta con ese correo, acabamos de enviarte un enlace para restablecer tu contraseña. Puede tardar un minuto en llegar.',
    'Use a different email': 'Usar otro correo', 'Back to log in': 'Volver a iniciar sesión',
    'Choose a new password for your account.': 'Elige una nueva contraseña para tu cuenta.', 'New password': 'Nueva contraseña',
    'Save password': 'Guardar contraseña', 'This link has expired': 'Este enlace ha caducado',
    'Reset links work once and expire after a while. Request a new one and try again.': 'Los enlaces de restablecimiento funcionan una sola vez y caducan después de un tiempo. Solicita uno nuevo e inténtalo otra vez.',
    'Send a new link': 'Enviar un nuevo enlace',
    'Please enter your email.': 'Escribe tu correo electrónico.', 'Please enter your password.': 'Escribe tu contraseña.',
    'Please enter your first name.': 'Escribe tu nombre.', 'Your password needs at least 8 characters.': 'Tu contraseña debe tener al menos 8 caracteres.',
    'Almost there. Check your email for a link to confirm your account, then log in.': 'Ya casi. Revisa tu correo para encontrar el enlace que confirma tu cuenta y luego inicia sesión.',
    'That email or password is not right.': 'Ese correo o contraseña no es correcto.',
    'An account with that email already exists. Try logging in.': 'Ya existe una cuenta con ese correo. Prueba iniciando sesión.',
    'Password reset emails need the live database. This copy of the site is in demo mode.': 'Los correos para restablecer la contraseña necesitan la base de datos real. Esta copia del sitio está en modo de demostración.',
    'That email is already in use.': 'Ese correo ya está en uso.', 'Something went wrong. Please try again.': 'Algo salió mal. Inténtalo de nuevo.',
    'Please confirm your email first. Check your inbox for the link.': 'Primero confirma tu correo. Busca el enlace en tu bandeja de entrada.',
    'Too many tries. Please wait a minute and try again.': 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.',
    /* dashboard */
    'Start here': 'Empieza aquí', 'Pick up where you left off': 'Continúa donde lo dejaste', 'Start lesson': 'Empezar lección',
    'Resume lesson': 'Continuar lección', 'All caught up': 'Estás al día',
    'You have finished every lesson that is ready': 'Terminaste todas las lecciones disponibles', 'New lessons are on the way.': 'Pronto habrá lecciones nuevas.',
    'Back to the library': 'Volver a la biblioteca', 'No streak yet': 'Aún no tienes racha', 'Do a lesson today to start one': 'Haz una lección hoy para empezar una',
    'Keep it going tomorrow': 'Sigue mañana', 'Do a lesson today to keep it going': 'Haz una lección hoy para mantenerla',
    'Nothing to review': 'Nada que repasar', 'Lessons you do not pass on the first try show up here.': 'Las lecciones que no apruebes al primer intento aparecerán aquí.',
    'Review now →': 'Repasar ahora →', 'Your path': 'Tu camino', 'Coming soon': 'Próximamente',
    /* progress */
    'Your progress': 'Tu progreso', 'Lessons practiced': 'Lecciones practicadas', 'How many lessons you have done practice on so far.': 'Cuántas lecciones has practicado hasta ahora.',
    'Mastered': 'Dominadas', 'Lessons you passed with 2 of 3 on practice, or 4 of 5.': 'Lecciones que aprobaste con 2 de 3 en la práctica, o 4 de 5.',
    'By category': 'Por categoría', 'Percent correct in each area, weakest first. Expand any topic for the concept-level breakdown.': 'Porcentaje de aciertos en cada área, de la más débil a la más fuerte. Abre cualquier tema para ver el detalle por concepto.',
    'Answer a few practice questions and your results by category will show up here.': 'Responde algunas preguntas de práctica y tus resultados por categoría aparecerán aquí.',
    "Where you'd get caught": 'Dónde podrías tropezar',
    'Once you have answered some practice questions, the spots you miss most will show up here.': 'Cuando hayas respondido algunas preguntas de práctica, los puntos que más fallas aparecerán aquí.',
    'Nothing is slipping right now. Nice work.': 'Por ahora nada se te está escapando. Buen trabajo.',
    'Train your weak spots': 'Entrena tus puntos débiles',
    /* learn */
    'Ten sections that build on each other. Start anywhere, or go in order.': 'Diez secciones que se apoyan entre sí. Empieza donde quieras o ve en orden.',
    'mastered ·': 'dominadas ·', 'to review': 'por repasar', 'Up now': 'Ahora', 'Up next': 'Sigue', 'Start': 'Empezar', 'Resume': 'Continuar',
    'Complete': 'Completa',
    /* settings */
    'Manage your account and how Dollar Matters reminds you.': 'Administra tu cuenta y cómo te recuerda Dollar Matters.',
    'Profile': 'Perfil', 'Last name': 'Apellido', 'Save changes': 'Guardar cambios', 'Language': 'Idioma',
    'Lessons, practice and menus all switch language. Your choice is saved on this device.': 'Las lecciones, la práctica y los menús cambian de idioma. Tu elección se guarda en este dispositivo.',
    'Read in Spanish': 'Leer en español', 'Current password': 'Contraseña actual', 'Update password': 'Actualizar contraseña',
    'Reminders': 'Recordatorios', 'Daily reminder': 'Recordatorio diario', 'A short nudge to finish a lesson each day.': 'Un breve aviso para terminar una lección cada día.',
    'Weekly progress email': 'Correo semanal de progreso', 'A summary of what you finished this week.': 'Un resumen de lo que terminaste esta semana.',
    'New lesson announcements': 'Avisos de lecciones nuevas', 'Hear when we add new sections.': 'Entérate cuando agreguemos secciones nuevas.',
    'Delete account': 'Eliminar cuenta', "This removes your progress and can't be undone.": 'Esto elimina tu progreso y no se puede deshacer.',
    'Delete my account': 'Eliminar mi cuenta', 'Click again to delete for good': 'Haz clic otra vez para eliminar definitivamente',
    'Saved.': 'Guardado.', 'Saved. Check your new email address for a link to confirm the change.': 'Guardado. Revisa tu nuevo correo para encontrar el enlace que confirma el cambio.',
    'Please enter your current password.': 'Escribe tu contraseña actual.', 'Your new password needs at least 8 characters.': 'Tu nueva contraseña debe tener al menos 8 caracteres.',
    'Your current password is not right.': 'Tu contraseña actual no es correcta.', 'Password updated.': 'Contraseña actualizada.',
    'Please enter your email.': 'Escribe tu correo electrónico.',
    /* lesson */
    'Listen to this lesson': 'Escuchar esta lección', 'Playback speed': 'Velocidad de reproducción', 'Key insight': 'Idea clave',
    'Common mistake': 'Error común', 'Try it': 'Pruébalo', 'Glossary': 'Glosario', 'New to the lingo? Every term used above, in plain English.': '¿Te suenan raros algunos términos? Todos los que usamos arriba, en lenguaje sencillo.',
    'Frequently asked': 'Preguntas frecuentes', 'Practice what you just learned': 'Practica lo que acabas de aprender', 'Help us improve': 'Ayúdanos a mejorar',
    'How useful was this lesson?': '¿Qué tan útil fue esta lección?', 'Thank you. Your feedback helps us improve.': 'Gracias. Tu opinión nos ayuda a mejorar.',
    '← Previous': '← Anterior', 'Next →': 'Siguiente →', 'On this page': 'En esta página',
    /* quiz */
    'Quiz progress': 'Progreso del cuestionario', 'Select an answer': 'Elige una respuesta', 'Check answer': 'Comprobar respuesta',
    'Next question': 'Siguiente pregunta', 'See results': 'Ver resultados', 'Correct.': 'Correcto.', 'Not quite.': 'No exactamente.',
    'Back to the lesson': 'Volver a la lección', 'Next lesson': 'Siguiente lección', 'Practice again': 'Practicar otra vez',
    'Back to progress': 'Volver al progreso', 'Train again': 'Entrenar otra vez', 'Weak spots': 'Puntos débiles',
    'Clean sweep. Those spots are looking much stronger.': 'Pleno. Esos puntos se ven mucho más fuertes.',
    'Good work. Your weak spots update as you answer, so come back to keep tightening them.': 'Buen trabajo. Tus puntos débiles se actualizan al responder, así que vuelve para seguir mejorándolos.',
    'Lesson mastered.': 'Lección dominada.',
    'We could not save this result. Check your connection and try again.': 'No pudimos guardar este resultado. Revisa tu conexión e inténtalo de nuevo.',
    'Deleting': 'Eliminando', 'Saving': 'Guardando', 'Sending': 'Enviando', 'Updating': 'Actualizando',
    'Something went wrong loading your data': 'Algo salió mal al cargar tus datos'
  };
  var plural = function (n, a, b) { return n === 1 ? a : b; };
  var R = [
    [/^Welcome, (.+)$/, function (m) { return 'Hola, ' + m[1]; }],
    [/^Welcome back, (.+)$/, function (m) { return 'Hola de nuevo, ' + m[1]; }],
    [/^You are in Section (\d+), (.+)\.$/, function (m) { return 'Estás en la Sección ' + m[1] + ', ' + m[2] + '.'; }],
    [/^Start with Section 1, (.+)\.$/, function (m) { return 'Empieza con la Sección 1, ' + m[1] + '.'; }],
    [/^Lesson (\S+) · (\d+) min$/, function (m) { return 'Lección ' + m[1] + ' · ' + m[2] + ' min'; }],
    [/^(\d+) of (\d+) lessons done in Section (\d+)$/, function (m) { return m[1] + ' de ' + m[2] + ' lecciones completadas en la Sección ' + m[3]; }],
    [/^(\d+) of (\d+) done$/, function (m) { return m[1] + ' de ' + m[2] + ' completadas'; }],
    [/^(\d+) day streak$/, function (m) { return 'Racha de ' + m[1] + plural(+m[1], ' día', ' días'); }],
    [/^(\d+) lessons? to review$/, function (m) { return m[1] + plural(+m[1], ' lección', ' lecciones') + ' por repasar'; }],
    [/^(.+) (needs|need) another try\.$/, function (m) { return m[1] + (m[2] === 'needs' ? ' necesita' : ' necesitan') + ' otro intento.'; }],
    [/^(\d+) of (\d+) lessons mastered$/, function (m) { return m[1] + ' de ' + m[2] + ' lecciones dominadas'; }],
    [/^(\d+) of (\d+) lessons$/, function (m) { return m[1] + ' de ' + m[2] + ' lecciones'; }],
    [/^(\d+) lessons?$/, function (m) { return m[1] + plural(+m[1], ' lección', ' lecciones'); }],
    [/^(\d+) of (\d+) sections done$/, function (m) { return m[1] + ' de ' + m[2] + ' secciones completadas'; }],
    [/^(\d+) min$/, function (m) { return m[1] + ' min'; }],
    [/^Listen · (\d+) min$/, function (m) { return 'Escuchar · ' + m[1] + ' min'; }],
    [/^Written by Dollar Matters student volunteers(?: · Reviewed by (.+?))? · (\d+) min read$/, function (m) { return 'Escrito por voluntarios estudiantes de Dollar Matters' + (m[1] ? ' · Revisado por ' + m[1] : '') + ' · ' + m[2] + ' min de lectura'; }],
    [/^Question (\d+) of (\d+)$/, function (m) { return 'Pregunta ' + m[1] + ' de ' + m[2]; }],
    [/^(\d+) of (\d+) correct$/, function (m) { return m[1] + ' de ' + m[2] + ' correctas'; }],
    [/^(\d+) of (\d+) recent$/, function (m) { return m[1] + ' de ' + m[2] + ' recientes'; }],
    [/^(\d+) of (\d+)$/, function (m) { return m[1] + ' de ' + m[2]; }],
    [/^(\d+) percent correct$/, function (m) { return m[1] + ' por ciento correcto'; }],
    [/^\d+ percent(?:, \d+ percent)*$/, function (m) { return m[0].replace(/percent/g, 'por ciento'); }],
    [/^(\d+) stars?$/, function (m) { return m[1] + plural(+m[1], ' estrella', ' estrellas'); }],
    [/^Focus areas: your weakest spots · last (\d+) answers$/, function (m) { return 'Áreas de enfoque: tus puntos más débiles · últimas ' + m[1] + ' respuestas'; }],
    [/^Practice: (.+) \| Dollar Matters$/, function (m) { return 'Práctica: ' + m[1] + ' | Dollar Matters'; }],
    [/^Lesson mastered\. Next up: (.+)\.$/, function (m) { return 'Lección dominada. Sigue: ' + m[1] + '.'; }],
    [/^Lesson mastered\. You have finished every lesson that is ready\.$/, function () { return 'Lección dominada. Terminaste todas las lecciones disponibles.'; }],
    [/^Almost there\. Look back over the lesson, then try again whenever you are ready\. Getting (\d+) of (\d+) marks it as mastered\.$/, function (m) { return 'Ya casi. Repasa la lección y vuelve a intentarlo cuando quieras. Con ' + m[1] + ' de ' + m[2] + ' se marca como dominada.'; }],
    [/^Something went wrong loading your data: (.*)$/, function (m) { return 'Algo salió mal al cargar tus datos: ' + m[1]; }]
  ];
  var ATTRS = ['aria-label', 'placeholder', 'title', 'data-tip', 'alt'];
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function tr(s) {
    var k = norm(s); if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(X, k)) return X[k];
    for (var i = 0; i < R.length; i++) { var m = k.match(R[i][0]); if (m) return R[i][1](m); }
    return null;
  }
  window.DM_UI_TR = tr;
  function text(n) {
    var v = n.nodeValue, t = tr(v);
    if (t !== null && t !== norm(v)) n.nodeValue = v.match(/^\s*/)[0] + t + v.match(/\s*$/)[0];
  }
  function attrs(el) {
    ATTRS.forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a); if (!v) return;
      var t = tr(v); if (t !== null && t !== norm(v)) el.setAttribute(a, t);
    });
  }
  function walk(n) {
    if (n.nodeType === 3) { text(n); return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    attrs(n);
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  function start() {
    walk(document.documentElement);
    new MutationObserver(function (recs) {
      recs.forEach(function (r) {
        if (r.type === 'characterData') text(r.target);
        else if (r.type === 'attributes') attrs(r.target);
        else r.addedNodes.forEach(walk);
      });
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
