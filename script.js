document.addEventListener('DOMContentLoaded', () => {

  /* ================= REFERENCIAS ================= */
  const vistas = document.querySelectorAll('.vista');
  const btnEntrar = document.getElementById('btnEntrar');
  const moodBtns = document.querySelectorAll('.mood-btn');
  const btnVolver = document.getElementById('btnVolver');
  const btnFotos = document.getElementById('btnFotos');
  const btnFinal = document.getElementById('btnFinal');

  const textoCarta = document.getElementById('textoCarta');
  const fotoMood = document.getElementById('fotoMood');
  const linkCancion = document.getElementById('linkCancion');

  let moodActual = '';

  /* ================= UTILIDAD ================= */
  function mostrarVista(id) {
    vistas.forEach(vista => {
      vista.classList.remove('activa', 'fade-in');
    });

    const vistaActual = document.getElementById(id);
    if (!vistaActual) return;

    vistaActual.classList.add('activa');
    void vistaActual.offsetWidth;
    vistaActual.classList.add('fade-in');
  }

  /* ================= NAVEGACIÓN ================= */
  btnEntrar?.addEventListener('click', () => {
    mostrarVista('moods');
  });

  btnVolver?.addEventListener('click', () => {
    mostrarVista('moods');
  });

  btnFotos?.addEventListener('click', () => {
    mostrarVista('fotos');
  });

  btnFinal?.addEventListener('click', () => {
    mostrarVista('final');
  });

  /* ================= CARTAS ================= */
  const cartas = {
    feliz: [
      "Me gusta verte feliz. No porque todo esté perfecto, sino porque sé todo lo que has tenido que cargar para llegar hasta aquí. Verte sonreír me recuerda que valió la pena.",
      "Guarda este momento. No para presumirlo, sino para recordarte que también te mereces días ligeros, risas sinceras y calma.",
      "Cuando estás feliz, todo a tu alrededor se siente un poco más seguro. Gracias por ser esa presencia que tranquiliza incluso sin decir nada.",
      "Disfruta este día sin pensar en lo que sigue. Hoy no tienes que ser fuerte, solo estar.",
      "Si hoy sonríes, deja que sea completa. No le debes explicaciones a nadie por sentirte bien."
    ],
    triste: [
      "No tienes que sostenerlo todo siempre. Incluso tú, que has sido tan fuerte, tienes derecho a romperte un poco.",
      "Si hoy duele más de lo normal, no pasa nada. No te hace débil, te hace humana.",
      "Ojalá pudieras verte como yo te veo ahora: incluso triste sigues siendo valiosa, suficiente y admirable.",
      "No tienes que tener respuestas hoy. Solo atravesar el día ya es un logro.",
      "Este momento no borra todo lo que eres. Va a pasar. Y cuando pase, aquí seguirás, como siempre."
    ],
    cansada: [
      "Has dado demasiado por mucho tiempo. Descansar no es rendirse, es cuidarte.",
      "No tienes que poder con todo hoy. El mundo puede esperar un rato.",
      "El cansancio no disminuye lo increíble que eres. Solo te pide pausa.",
      "Ojalá hoy seas un poco más amable contigo. Nadie te exige tanto como tú misma.",
      "Si hoy solo puedes respirar y seguir, eso es más que suficiente."
    ],
    ansiosa: [
      "Respira. No todo lo que pasa por tu cabeza es una urgencia.",
      "No tienes que resolver toda la vida hoy. Solo este momento.",
      "La ansiedad hace ruido, pero no siempre tiene razón.",
      "Estoy orgullosa de ti incluso en los días donde todo se siente demasiado.",
      "Ve despacio. Paso a paso sigue siendo avanzar."
    ],
    pensativa: [
      "Pensar tanto también cansa. Date permiso de salir un rato de tu cabeza.",
      "No todas las preguntas necesitan respuesta inmediata.",
      "Dudar no te hace insegura, te hace consciente.",
      "Ojalá recuerdes que no todo lo que cuestionas es un error.",
      "Estás creciendo, incluso cuando no se nota desde adentro."
    ],
    nose: [
      "No saber también es un lugar válido para estar.",
      "No tienes que entenderlo todo ahora.",
      "A veces sentir raro es solo una señal de cambio.",
      "No pasa nada si hoy no puedes ponerle nombre a lo que sientes.",
      "Quédate aquí un momento. Descansa. Mañana será más claro."
    ]
  };

  /* ================= CANCIONES POR MOOD ================= */
  const canciones = {
    feliz: "https://open.spotify.com/intl-es/track/4h9wh7iOZ0GGn8QVp4RAOB?si=a43189b6c6634030",
    triste: "https://open.spotify.com/intl-es/track/7pT6WSg4PCt4mr5ZFyUfsF?si=aa109f1e78b54573",
    cansada: "https://open.spotify.com/intl-es/track/6LtHYDgYHRCHoKK3snfr2w?si=851bfeabcdc04bc8",
    ansiosa: "https://open.spotify.com/intl-es/track/2IssBpPtHcViZL5vYQNHhA?si=d26a1b4ed91145f6",
    pensativa: "https://open.spotify.com/intl-es/track/5tFCHPbtz4plGwDnH2b1QV?si=a96776ca21b2486e",
    nose: "https://open.spotify.com/intl-es/track/4Svpc4QRvDW0J34AE30S9c?si=ad0de8d1a7a843ca"
  };

  /* ================= SELECCIÓN POR DÍA ================= */
  function obtenerCartaDelDia(mood) {
    const hoy = new Date().getDate();
    const lista = cartas[mood];
    return lista[hoy % lista.length];
  }

  /* ================= MOODS ================= */
  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      moodActual = btn.dataset.mood;

      textoCarta.classList.remove('carta-activa');
      void textoCarta.offsetWidth;

      textoCarta.textContent = obtenerCartaDelDia(moodActual);
      textoCarta.classList.add('carta-activa');

      fotoMood.src = `assets/images/${moodActual}.jpg`;
      linkCancion.href = canciones[moodActual];
      linkCancion.style.display = 'inline-block';

      mostrarVista('carta');
    });
  });

});
