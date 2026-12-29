// Selector de idioma: inglés por defecto, español opcional
(function () {
  const EN = {
    'Sobre mí': 'About', 'Proyectos': 'Projects', 'Contacto': 'Contact',
    'Desarrollador back-end · Soporte técnico': 'Back-end developer · IT support',
    'Trabajo con Java y Spring Boot. También armo sitios web y vengo de varios años resolviendo problemas de soporte técnico en el momento.':
      'I work with Java and Spring Boot. I also build websites, and I bring several years of solving tech support problems on the spot.',
    'Ver proyectos': 'See projects',
    'Soy técnico en informática y vivo en Malvinas Argentinas, Buenos Aires. Hoy me enfoco en el back-end con Java y Spring Boot, y estudio Ingeniería Mecánica en la UTN Pacheco.':
      'I’m an IT technician based in Malvinas Argentinas, Buenos Aires. I currently focus on back-end development with Java and Spring Boot, and I study Mechanical Engineering at UTN Pacheco.',
    'Hago APIs, bases de datos y la parte web que las usa. El soporte técnico me enseñó a pensar en quien está del otro lado: qué se rompe, cuándo y cómo se lo explico.':
      'I build APIs, databases and the web front end that uses them. Tech support taught me to think about the person on the other side: what breaks, when, and how to explain it.',
    'Experiencia': 'Experience',
    'Datos': 'Data', 'Herramientas': 'Tools', 'Soporte y redes': 'Support and networking',
    'Helpdesk, Active Directory, Linux, DHCP, DNS, routing, Ubiquiti': 'Help desk, Active Directory, Linux, DHCP, DNS, routing, Ubiquiti',
    'Sistema de pañol con Spring Boot': 'Tool room system with Spring Boot',
    'Migración de un sistema PHP de pañol y administración a una sola app Java. En desarrollo.':
      'Migrating a PHP tool room and admin system into a single Java app. In progress.',
    'Sistema de inventario': 'Inventory system',
    'Inventario del pañol de la Técnica N°1 José de San Martín.': 'Tool room inventory for Técnica N°1 José de San Martín technical school.',
    'Robot Delta IoT': 'IoT Delta Robot',
    'Interfaz para programar secuencias de hasta 99 robots delta y enviarlas por MQTT a ESP32, con Raspberry Pi 5, Mosquitto y Node-RED.':
      'Interface to program sequences for up to 99 delta robots and send them over MQTT to ESP32, using Raspberry Pi 5, Mosquitto and Node-RED.',
    'Robot de fútbol': 'Soccer robot',
    'Robot con ESP32 controlado con un joystick de PS3 por RF y Bluetooth.': 'ESP32 robot controlled with a PS3 gamepad over RF and Bluetooth.',
    'ESP32 a Raspberry a base de datos': 'ESP32 to Raspberry to database',
    'Varios ESP32 envían datos a una Raspberry que los guarda en una base de datos.':
      'Several ESP32 boards send data to a Raspberry that stores it in a database.',
    'CRUD con PHP y MySQL': 'CRUD with PHP and MySQL',
    'Práctica de CRUD completo con PHP y MySQL.': 'Full CRUD practice project with PHP and MySQL.',
    'Soporte IT en eventos, Feria Kawai': 'IT event support, Feria Kawai',
    'En curso': 'Ongoing',
    'Técnico informático y redes, Tecnocraft': 'IT and network technician, Tecnocraft',
    'Eventos': 'Events',
    'Desarrollo web en PHP y MySQL, pasantías en la Técnica N°1': 'Web development with PHP and MySQL, internships at Técnica N°1',
    '2024 a 2025': '2024 to 2025',
    'Soporte técnico freelance': 'Freelance tech support',
    'Independiente': 'Self-employed',
    'Estoy buscando trabajo en desarrollo web, back-end y soporte técnico.':
      'I’m looking for work in web development, back-end and tech support.'
  };
  const MESES = { ene: 'Jan', abr: 'Apr', ago: 'Aug', dic: 'Dec', feb: 'Feb', mar: 'Mar', may: 'May', jun: 'Jun', jul: 'Jul', sept: 'Sep', sep: 'Sep', oct: 'Oct', nov: 'Nov' };

  let lang = 'en';
  try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.style.cssText = 'margin-left:18px;background:none;border:1px solid var(--ln);border-radius:20px;color:var(--tx);font:inherit;font-size:.8rem;padding:2px 12px;cursor:pointer';
  document.querySelector('nav div').appendChild(btn);

  function apply() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (n.parentNode === btn || n.parentNode.tagName === 'SCRIPT') continue;
      if (n._es === undefined) n._es = n.nodeValue;
      let text = n._es;
      if (lang === 'en') {
        const key = text.trim();
        if (EN[key]) text = text.replace(key, EN[key]);
        else if (n.parentNode.dataset.repo) {
          text = text.replace(/· (\w+)\.?/, (m, mes) => '· ' + (MESES[mes] || mes));
        }
      }
      if (n.nodeValue !== text) n.nodeValue = text;
    }
    document.documentElement.lang = lang;
    document.title = 'Facundo Silva · ' + (lang === 'en' ? 'Back-end Developer' : 'Desarrollador back-end');
    btn.textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
  }

  btn.addEventListener('click', () => {
    lang = lang === 'en' ? 'es' : 'en';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    apply();
  });

  // vuelve a traducir cuando llegan las fechas de GitHub
  new MutationObserver(apply).observe(document.getElementById('list'), { childList: true, subtree: true });
  apply();
})();
