const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");

// Abrir y cerrar menú
menuBtn.addEventListener("click", () => sidebar.classList.add("active"));
closeBtn.addEventListener("click", () => sidebar.classList.remove("active"));

// Contenido de cada sección
const sections = {
  eventos: `
    <section class="anuncio">
      <h2>📢 Evento Cultural 2025</h2>
      <img src="https://scontent.fgdl2-3.fna.fbcdn.net/v/t39.30808-6/480170477_964393412337222_7904798284613862892_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=103&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeFdFidd84QupQylyKoJIRy1Lw2B2dYlIJ0vDYHZ1iUgnfptCt3L3J6ZM1CxY8h4CpOXLZTIfwTbs0NmXpYt5Qig&_nc_ohc=UFOv_ixtoPkQ7kNvwF8dgm1&_nc_oc=AdmMcfinVUyZ2PB98PEpwrgSJkSNQR3Z0rprBBqoCyH-MMkS2Lfv-5JsqMM_eZgoeWpb2gilrDItF3Q8elry2pPl&_nc_zt=23&_nc_ht=scontent.fgdl2-3.fna&_nc_gid=2ZMTv5kp6o1EweeVrFPxuQ&oh=00_AfV3LIEsrlsJRnJA34VYdqNX6qvnO3NgYRdDvv3ahd3fhA&oe=68B2D198" alt="Evento Cultural" class="anuncio-img">
      <p>Se invita a toda la comunidad estudiantil al evento cultural el <b>15 de septiembre</b> en el auditorio principal.</p>
    </section>
    <section class="anuncio">
      <h2>📢 Feria de Ciencia</h2>
      <img src="feria-ciencia.jpg" alt="Feria de Ciencia" class="anuncio-img">
      <p>Participa en la Feria de Ciencia el <b>20 de septiembre</b>. Se premiarán los mejores proyectos.</p>
    </section>
  `,
  noticias: `
    <section class="anuncio">
      <h2>📢 Resultados del Torneo Deportivo</h2>
      <img src="torneo.jpg" alt="Torneo Deportivo" class="anuncio-img">
      <p>El equipo de fútbol ganó el torneo inter-preparatorias. ¡Felicidades a todos los participantes!</p>
    </section>
  `,
  anuncios: `
    <section class="anuncio">
      <h2>🚨 ATENCIÓN ASPIRANTES 2026-A 🚨</h2>
      <img src="https://scontent.fgdl2-3.fna.fbcdn.net/v/t39.30808-6/538130480_1101114321998463_4619351211619737718_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFUQ1IcBE5WWebjT1Z3sGyB_0X80VOgWQv_RfzRU6BZC1zWlg6A3kOpyv1SPuYPgl5Y6cYgiiLETsAYkrNBAf5a&_nc_ohc=2lBDZ1xHkjsQ7kNvwEllTcM&_nc_oc=Adn-N9JiFMSe7mjESJRewClI-2lkzMgChdpNIoDh-eF_d-CjTYkTWqDFSaQTKsIDvt1CW8XMudnmuBK1xc3RtQXn&_nc_zt=23&_nc_ht=scontent.fgdl2-3.fna&_nc_gid=33VYTuK1TMIypf-nWMBZCQ&oh=00_AfXYG9R8IGyn9sSsh2VJYEc9eGfyJS32En-HDpL3OGW2Ww&oe=68B2F0ED" alt="Torneo Deportivo" class="anuncio-img">
      <p>🚨 ATENCIÓN ASPIRANTES 2026-A 🚨
      Si fuiste admitido, deberás cursar el SEMESTRE BASE 💡🎓
      📅 Sesión Informativa: martes 26 de agosto
      📍 Auditorio Cultural
      10:00 hrs → Apellido paterno A - L
      16:00 hrs → Apellido paterno M - Z
      👩‍👩‍👦 Debes asistir con mamá o papá.
      📌 Lleva tu número de registro, fecha de nacimiento y correo electrónico.
      ✅ ¡No faltes! Es el primer paso para iniciar con éxito tu camino en la Prepa 17.
      🔗 Más info: <a href="https://campusvirtual.sems.udg.mx/" target="_blank">https://campusvirtual.sems.udg.mx/</a>.
      </p>
      
    </section>
    
    <section class="anuncio">
      <h2>🎶💃🕺 ¡Convocatoria Interprepas Hip Hop – Jazz 2025! 💃🕺🎶</h2>
      <img src="https://scontent.fgdl2-3.fna.fbcdn.net/v/t39.30808-6/518384549_1099596645483564_5671004734453992567_n.jpg?stp=dst-jpg_s720x720_tt6&_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeH7wIZNKVATSNAw00Drgz3Kd5ywCRjhkW93nLAJGOGRb91n4GNBuDKcUv_qh8Qh2oJRxsNo0hGIreuoFz67EepY&_nc_ohc=WozeatQytr0Q7kNvwEdVyMJ&_nc_oc=Adk38-fuyBVdI8_atbGC3Uevl8kzFwgVpQiXuXF3JORc89bUHwDpxDwKFzAdz9Bv826JFaskiUN9JK4loUyYRM9n&_nc_zt=23&_nc_ht=scontent.fgdl2-3.fna&_nc_gid=xG8fw_s4-mmtxdIl-BudrA&oh=00_AfXHJGDw1bxP8NkiuRbQsF9OdD4WOAYN8QenkFMLtwTwVA&oe=68B2F0A9" alt="Torneo Deportivo" class="anuncio-img">
      <p>¿Tienes talento para el baile? 🌟 ¡Esta es tu oportunidad de representar a la Preparatoria 17 en el Interprepas 2025!
      📅 Casting: Viernes 29 de agosto
      ⏰ Hora: 11:30 a.m.
      📍 Lugar: Auditorio Cultural
      ✨ Requisitos:
      ✔️ Presentar una rutina de 1 minuto.
      ✔️ Ser estudiante de:
      ▪️ BG 1º-2º semestre
      ▪️ BGC 3º-6º semestre
      ▪️ BTDI 2º-6º semestre
      ▪️ BTDS 2º-6º semestre
      ✔️ Compromiso para asistir a ensayos y representar a la prepa en eventos internos y externos.
      📌 Fecha límite de registro: Miércoles 27 de agosto.
      🔗 Regístrate escaneando el código QR del cartel.
      ℹ️ Más información en Coordinación Académica con la Mtra. Nina Katiuska Delgadillo Zárate.
      👉 ¡No dejes pasar esta oportunidad y demuestra tu talento en el escenario! 🔥</p>
          </section>
  `,

Informacion: `
  <section class="anuncio">
    <h2>📢 Contacto</h2>
    <p>Teléfonos: +52 33 3695 5723  /  +52 33 3268 7088</p>
  </section>

<section class="anuncio">
    <h2>📍 Ubicación</h2>
    <p>Haz clic en el mapa para ver la ubicación en Google Maps:</p>
    <a href="https://maps.app.goo.gl/udjtYBCGrXmRPTai6" target="_blank">
      <img 
        src="https://maps.googleapis.com/maps/api/staticmap?center=20.6736,-103.344&zoom=15&size=600x300&markers=color:red%7C20.6736,-103.344&key=TU_API_KEY" 
        alt="Mapa Ubicación" 
        style="width:100%; height:auto; border:1px solid #ccc; border-radius:8px;"
      >
    </a>
  </section>
`,
}

// Función para cargar sección
document.querySelectorAll('#sidebar ul li a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const section = link.dataset.section;
    content.innerHTML = sections[section];
    sidebar.classList.remove("active");
  });
});

// Cargar sección por defecto al iniciar
content.innerHTML = sections['eventos'];
