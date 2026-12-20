document.addEventListener("DOMContentLoaded", () => {
  // Función auxiliar para que etiquetas como <nav> o <fieldset> se vean bien en desplegables
  function escaparHTML(texto) {
    return texto
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. Fondos animados cambiantes (Modo Auto + selección manual)
  const btnFondo = document.getElementById("btn-fondo");
  const imgFondo = document.getElementById("fondo-animado-img");
  const listaFondosAnimados = [
    "imagenes/fondo-ondas.svg",
    "imagenes/fondo-siluetas.svg",
    "imagenes/fondo-red.svg",
    "imagenes/fondo-aurora.svg"
  ];
  const modosFondo = [
    { nombre: "Auto", tipo: "auto" },
    { nombre: "Ondas", archivo: "imagenes/fondo-ondas.svg" },
    { nombre: "Siluetas", archivo: "imagenes/fondo-siluetas.svg" },
    { nombre: "Red", archivo: "imagenes/fondo-red.svg" },
    { nombre: "Aurora", archivo: "imagenes/fondo-aurora.svg" },
    { nombre: "Sólido", archivo: "" }
  ];

  let indiceModo = Number(localStorage.getItem("webfacil-modo-fondo")) || 0;
  if (indiceModo < 0 || indiceModo >= modosFondo.length) indiceModo = 0;
  let indiceAuto = 0;
  let intervaloAuto = null;

  function cambiarImagenSuave(ruta) {
    if (!imgFondo) return;
    if (!ruta) {
      imgFondo.style.opacity = "0";
      return;
    }
    imgFondo.style.opacity = "0.25";
    setTimeout(() => {
      imgFondo.src = ruta;
      imgFondo.style.opacity = "0.92";
    }, 350);
  }

  function aplicarModoFondo(indice) {
    if (intervaloAuto) {
      clearInterval(intervaloAuto);
      intervaloAuto = null;
    }

    const modo = modosFondo[indice];
    if (btnFondo) btnFondo.textContent = `Fondo: ${modo.nombre}`;

    if (modo.tipo === "auto") {
      cambiarImagenSuave(listaFondosAnimados[indiceAuto]);
      intervaloAuto = setInterval(() => {
        indiceAuto = (indiceAuto + 1) % listaFondosAnimados.length;
        cambiarImagenSuave(listaFondosAnimados[indiceAuto]);
      }, 14000);
    } else {
      cambiarImagenSuave(modo.archivo);
    }

    localStorage.setItem("webfacil-modo-fondo", String(indice));
  }

  aplicarModoFondo(indiceModo);

  if (btnFondo) {
    btnFondo.addEventListener("click", () => {
      indiceModo = (indiceModo + 1) % modosFondo.length;
      aplicarModoFondo(indiceModo);
    });
  }

  // 2. Buscador rápido en la barra superior
  const buscadorInput = document.getElementById("buscador-rapido");
  const listaResultados = document.getElementById("resultados-busqueda");
  const indiceTemas = [
    { titulo: "HTML5 Semántico (Apuntes)", etiqueta: "Módulo 1", destino: "#modulos", tab: "html-teoria" },
    { titulo: "Etiquetas HTML5 clave", etiqueta: "Módulo 1", destino: "#modulos", tab: "html-guia" },
    { titulo: "Código HTML5 formulario", etiqueta: "Código", destino: "#modulos", tab: "html-codigo" },
    { titulo: "Reto rápido HTML5", etiqueta: "Reto", destino: "#modulos", tab: "html-reto" },
    { titulo: "CSS3, Box Model y Variables", etiqueta: "Módulo 2", destino: "#modulos", tab: "css-teoria" },
    { titulo: "Propiedades Flexbox y Grid", etiqueta: "Módulo 2", destino: "#modulos", tab: "css-guia" },
    { titulo: "Código CSS3 adaptable", etiqueta: "Código", destino: "#modulos", tab: "css-codigo" },
    { titulo: "Reto rápido CSS3", etiqueta: "Reto", destino: "#modulos", tab: "css-reto" },
    { titulo: "JavaScript, Eventos y DOM", etiqueta: "Módulo 3", destino: "#modulos", tab: "js-teoria" },
    { titulo: "Métodos del DOM y localStorage", etiqueta: "Módulo 3", destino: "#modulos", tab: "js-guia" },
    { titulo: "Código botón interactivo JS", etiqueta: "Código", destino: "#modulos", tab: "js-codigo" },
    { titulo: "Reto rápido JavaScript", etiqueta: "Reto", destino: "#modulos", tab: "js-reto" },
    { titulo: "Laboratorio Flexbox en vivo", etiqueta: "Práctica", destino: "#laboratorio" },
    { titulo: "Autoevaluación aleatoria", etiqueta: "Quiz", destino: "#autoevaluacion" },
    { titulo: "Apuntes rápidos de clase", etiqueta: "FAQ", destino: "#faq" },
    { titulo: "Autores del proyecto", etiqueta: "Grupo", destino: "#autores" }
  ];

  if (buscadorInput && listaResultados) {
    buscadorInput.addEventListener("input", () => {
      const consulta = buscadorInput.value.trim().toLowerCase();
      if (!consulta) {
        listaResultados.setAttribute("hidden", "");
        listaResultados.innerHTML = "";
        return;
      }
      const coincidencias = indiceTemas
        .filter((item) => item.titulo.toLowerCase().includes(consulta) || item.etiqueta.toLowerCase().includes(consulta))
        .slice(0, 6);

      if (coincidencias.length === 0) {
        listaResultados.innerHTML = `<li><button type="button" disabled>Sin resultados para "${escaparHTML(consulta)}"</button></li>`;
      } else {
        listaResultados.innerHTML = coincidencias
          .map((item, i) => `<li><button type="button" data-idx="${i}"><span>${escaparHTML(item.titulo)}</span><span class="etiqueta-res">${escaparHTML(item.etiqueta)}</span></button></li>`)
          .join("");

        listaResultados.querySelectorAll("button[data-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const item = coincidencias[Number(btn.getAttribute("data-idx"))];
            const seccion = document.querySelector(item.destino);
            if (seccion) seccion.scrollIntoView({ behavior: "smooth" });
            if (item.tab) {
              const btnTodos = document.querySelector('.btn-filtro[data-filtro="todos"]');
              if (btnTodos) btnTodos.click();
              const btnTab = document.querySelector(`.tab-btn[data-tab="${item.tab}"]`);
              if (btnTab) btnTab.click();
            }
            buscadorInput.value = "";
            listaResultados.setAttribute("hidden", "");
          });
        });
      }
      listaResultados.removeAttribute("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".buscador-nav")) listaResultados.setAttribute("hidden", "");
    });
  }

  // 3. Barra de lectura, Scroll-Spy y botón volver arriba
  const barraProgreso = document.getElementById("barra-progreso");
  const btnArriba = document.getElementById("btn-arriba");
  const navLinks = document.querySelectorAll(".nav-link");
  const secciones = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    const scrollActual = window.scrollY;
    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const porcentaje = alturaTotal > 0 ? (scrollActual / alturaTotal) * 100 : 0;

    if (barraProgreso) barraProgreso.style.width = `${porcentaje}%`;
    if (btnArriba) {
      if (scrollActual > 300) btnArriba.removeAttribute("hidden");
      else btnArriba.setAttribute("hidden", "");
    }

    let seccionActual = "inicio";
    secciones.forEach((sec) => {
      if (scrollActual >= sec.offsetTop - 140) seccionActual = sec.getAttribute("id");
    });
    navLinks.forEach((link) => {
      link.classList.toggle("activo", link.getAttribute("href") === `#${seccionActual}`);
    });
  });

  if (btnArriba) {
    btnArriba.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // 4. Filtros de módulos
  const botonesFiltro = document.querySelectorAll(".btn-filtro");
  const tarjetasModulo = document.querySelectorAll(".tarjeta-modulo");
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
      const filtro = boton.getAttribute("data-filtro");
      tarjetasModulo.forEach((tarjeta) => {
        tarjeta.style.display = (filtro === "todos" || tarjeta.getAttribute("data-categoria") === filtro) ? "flex" : "none";
      });
    });
  });

  // 5. Pestañas dentro de cada módulo
  tarjetasModulo.forEach((tarjeta) => {
    const botonesTab = tarjeta.querySelectorAll(".tab-btn");
    const panelesTab = tarjeta.querySelectorAll(".panel-tab");
    botonesTab.forEach((boton) => {
      boton.addEventListener("click", () => {
        const objetivo = boton.getAttribute("data-tab");
        botonesTab.forEach((b) => { b.classList.remove("activo"); b.setAttribute("aria-selected", "false"); });
        panelesTab.forEach((p) => { p.classList.remove("activo"); p.setAttribute("hidden", ""); });
        boton.classList.add("activo");
        boton.setAttribute("aria-selected", "true");
        const panelActivo = tarjeta.querySelector(`#${objetivo}`);
        if (panelActivo) { panelActivo.classList.add("activo"); panelActivo.removeAttribute("hidden"); }
      });
    });
  });

  // 6. Copiar código
  document.querySelectorAll(".btn-copiar").forEach((boton) => {
    boton.addEventListener("click", async () => {
      const bloque = document.getElementById(boton.getAttribute("data-copiar"));
      if (!bloque) return;
      try {
        await navigator.clipboard.writeText(bloque.textContent.trim());
        const original = boton.textContent;
        boton.textContent = "✓ Copiado";
        setTimeout(() => { boton.textContent = original; }, 1600);
      } catch {
        boton.textContent = "Copia manual";
      }
    });
  });

  // 7. Mini-retos en cada módulo
  document.querySelectorAll(".opciones-reto").forEach((grupo) => {
    const correcta = grupo.getAttribute("data-respuesta");
    const opciones = grupo.querySelectorAll(".btn-opcion-reto");
    const feedback = grupo.parentElement.querySelector(".feedback-reto");
    opciones.forEach((opcion) => {
      opcion.addEventListener("click", () => {
        opciones.forEach((b) => b.classList.remove("correcta", "incorrecta"));
        if (opcion.getAttribute("data-valor") === correcta) {
          opcion.classList.add("correcta");
          if (feedback) { feedback.textContent = "¡Correcto! Muy bien."; feedback.style.color = "#34d399"; }
        } else {
          opcion.classList.add("incorrecta");
          if (feedback) { feedback.textContent = "Casi, revisa la pestaña Apuntes e intenta otra vez."; feedback.style.color = "#f87171"; }
        }
      });
    });
  });

  // 8. Progreso guardado (localStorage)
  const botonesCompletar = document.querySelectorAll(".btn-completar");
  const textoProgreso = document.getElementById("texto-progreso");
  const textoProgresoNav = document.getElementById("texto-progreso-nav");
  const rellenoProgreso = document.getElementById("relleno-progreso");
  const totalModulos = botonesCompletar.length;

  let guardados = [];
  try { guardados = JSON.parse(localStorage.getItem("webfacil-progreso")) || []; } catch { guardados = []; }

  function actualizarProgreso() {
    const activos = [];
    botonesCompletar.forEach((btn) => { if (btn.classList.contains("activo")) activos.push(btn.getAttribute("data-modulo")); });
    const completados = activos.length;
    const pct = totalModulos > 0 ? Math.round((completados / totalModulos) * 100) : 0;
    if (textoProgreso) textoProgreso.textContent = `${completados} de ${totalModulos} módulos completados (${pct}%)`;
    if (textoProgresoNav) textoProgresoNav.textContent = `${completados}/${totalModulos}`;
    if (rellenoProgreso) rellenoProgreso.style.width = `${pct}%`;
    localStorage.setItem("webfacil-progreso", JSON.stringify(activos));
  }

  botonesCompletar.forEach((boton) => {
    const id = boton.getAttribute("data-modulo");
    const tarjeta = boton.closest(".tarjeta-modulo");
    if (guardados.includes(id)) {
      boton.classList.add("activo");
      boton.setAttribute("aria-pressed", "true");
      boton.textContent = "✓ Completado";
      if (tarjeta) tarjeta.classList.add("completado");
    }
    boton.addEventListener("click", () => {
      const activo = boton.classList.toggle("activo");
      boton.setAttribute("aria-pressed", activo ? "true" : "false");
      boton.textContent = activo ? "✓ Completado" : "Marcar visto";
      if (tarjeta) tarjeta.classList.toggle("completado", activo);
      actualizarProgreso();
    });
  });
  actualizarProgreso();

  // 9. Laboratorio en vivo
  const labJustify = document.getElementById("lab-justify");
  const labRadio = document.getElementById("lab-radio");
  const labTexto = document.getElementById("lab-texto");
  const valorRadio = document.getElementById("valor-radio");
  const contenedorLab = document.getElementById("contenedor-lab");
  const salidaCssLab = document.getElementById("lab-css-salida");

  function actualizarLaboratorio() {
    if (!contenedorLab) return;
    const justify = labJustify ? labJustify.value : "center";
    const radio = labRadio ? labRadio.value : "12";
    const textoBase = labTexto && labTexto.value.trim() ? labTexto.value.trim() : "Bloque";
    contenedorLab.style.justifyContent = justify;
    if (valorRadio) valorRadio.textContent = `${radio}px`;
    contenedorLab.querySelectorAll(".caja-lab").forEach((caja, idx) => {
      caja.style.borderRadius = `${radio}px`;
      caja.textContent = `${textoBase} ${idx + 1}`;
    });
    if (salidaCssLab) salidaCssLab.textContent = `display: flex; justify-content: ${justify}; border-radius: ${radio}px;`;
  }
  if (labJustify) labJustify.addEventListener("change", actualizarLaboratorio);
  if (labRadio) labRadio.addEventListener("input", actualizarLaboratorio);
  if (labTexto) labTexto.addEventListener("input", actualizarLaboratorio);

  // 10. Evaluación aleatoria (15 preguntas -> 4 al azar, con texto escapado para que ninguna opción salga vacía)
  const bancoPreguntas = [
    { texto: "¿Cuál es la función principal de HTML5 en una página web?", opciones: [{ valor: "estilos", etiqueta: "Definir colores, márgenes y animaciones" }, { valor: "estructura", etiqueta: "Estructurar el contenido y el orden del documento" }, { valor: "servidor", etiqueta: "Administrar bases de datos en el servidor" }], correcta: "estructura", explicacion: "HTML5 define la estructura y el orden del contenido." },
    { texto: "¿Qué atributo vincula una etiqueta <label> con el identificador de un campo?", opciones: [{ valor: "for", etiqueta: "El atributo for" }, { valor: "href", etiqueta: "El atributo href" }, { valor: "src", etiqueta: "El atributo src" }], correcta: "for", explicacion: "El atributo 'for' enlaza <label> con el 'id' del campo." },
    { texto: "¿Qué etiqueta HTML5 es la más adecuada para el menú principal de navegación?", opciones: [{ valor: "nav", etiqueta: "<nav>" }, { valor: "footer", etiqueta: "<footer>" }, { valor: "span", etiqueta: "<span>" }], correcta: "nav", explicacion: "<nav> identifica el bloque de enlaces de navegación." },
    { texto: "¿Para qué sirve el atributo 'alt' en una etiqueta <img>?", opciones: [{ valor: "altura", etiqueta: "Definir la altura exacta en píxeles" }, { valor: "accesibilidad", etiqueta: "Dar texto alternativo si no carga la imagen y para lectores de pantalla" }, { valor: "enlace", etiqueta: "Convertir la imagen en un enlace externo" }], correcta: "accesibilidad", explicacion: "El atributo 'alt' describe la imagen si no carga y ayuda a la accesibilidad." },
    { texto: "¿Qué etiqueta agrupa campos relacionados dentro de un formulario?", opciones: [{ valor: "fieldset", etiqueta: "<fieldset>" }, { valor: "article", etiqueta: "<article>" }, { valor: "header", etiqueta: "<header>" }], correcta: "fieldset", explicacion: "<fieldset> agrupa controles de formulario junto con <legend>." },
    { texto: "¿Qué propiedad de CSS permite crear cuadrículas de filas y columnas?", opciones: [{ valor: "grid", etiqueta: "display: grid;" }, { valor: "block", etiqueta: "display: block;" }, { valor: "float", etiqueta: "float: center;" }], correcta: "grid", explicacion: "CSS Grid (display: grid) organiza elementos en filas y columnas." },
    { texto: "¿Qué regla de CSS adapta el diseño a celulares y tabletas?", opciones: [{ valor: "media", etiqueta: "@media" }, { valor: "import", etiqueta: "@import" }, { valor: "font", etiqueta: "@font-face" }], correcta: "media", explicacion: "Las reglas @media aplican estilos según el ancho de pantalla." },
    { texto: "¿Dónde se declaran habitualmente las variables globales de color en CSS?", opciones: [{ valor: "root", etiqueta: "Dentro del selector :root" }, { valor: "head", etiqueta: "Dentro de la etiqueta <head>" }, { valor: "script", etiqueta: "Dentro de script.js" }], correcta: "root", explicacion: "El selector :root guarda variables CSS reutilizables en toda la hoja." },
    { texto: "¿Qué valor de 'box-sizing' evita que el padding y el borde aumenten el ancho total?", opciones: [{ valor: "border-box", etiqueta: "border-box" }, { valor: "content-box", etiqueta: "content-box" }, { valor: "auto-box", etiqueta: "auto-box" }], correcta: "border-box", explicacion: "box-sizing: border-box incluye padding y borde dentro del ancho definido." },
    { texto: "¿Qué propiedad de Flexbox alinea los elementos horizontalmente en el eje principal?", opciones: [{ valor: "justify-content", etiqueta: "justify-content" }, { valor: "text-decoration", etiqueta: "text-decoration" }, { valor: "font-weight", etiqueta: "font-weight" }], correcta: "justify-content", explicacion: "justify-content controla cómo se reparten los elementos en el eje principal." },
    { texto: "¿Qué método de JavaScript permite escuchar eventos como clics o envíos?", opciones: [{ valor: "querySelector", etiqueta: "document.querySelector()" }, { valor: "addEventListener", etiqueta: "elemento.addEventListener()" }, { valor: "parseInt", etiqueta: "Number.parseInt()" }], correcta: "addEventListener", explicacion: "addEventListener() conecta funciones con clics o envíos en la página." },
    { texto: "¿Para qué sirve evento.preventDefault() al enviar un formulario?", opciones: [{ valor: "recargar", etiqueta: "Evitar que la página se recargue automáticamente" }, { valor: "borrar", etiqueta: "Borrar todos los archivos del proyecto" }, { valor: "cerrar", etiqueta: "Cerrar la pestaña del navegador" }], correcta: "recargar", explicacion: "preventDefault() detiene la recarga para validar y mostrar la nota ahí mismo." },
    { texto: "¿Qué herramienta del navegador guarda el progreso del estudiante al recargar?", opciones: [{ valor: "localStorage", etiqueta: "localStorage" }, { valor: "console.log", etiqueta: "console.log" }, { valor: "Math.random", etiqueta: "Math.random" }], correcta: "localStorage", explicacion: "localStorage guarda datos simples en el navegador aunque recargues." },
    { texto: "¿Qué método de classList agrega una clase si no existe y la quita si ya existe?", opciones: [{ valor: "toggle", etiqueta: "classList.toggle()" }, { valor: "push", etiqueta: "classList.push()" }, { valor: "split", etiqueta: "classList.split()" }], correcta: "toggle", explicacion: "classList.toggle() activa o desactiva una clase CSS en una sola línea." },
    { texto: "¿Qué propiedad actualiza el texto interno de un elemento HTML de forma segura?", opciones: [{ valor: "textContent", etiqueta: "elemento.textContent" }, { valor: "style.color", etiqueta: "elemento.style.color" }, { valor: "href", etiqueta: "elemento.href" }], correcta: "textContent", explicacion: "textContent cambia el texto plano sin interpretar etiquetas HTML." }
  ];

  const formulario = document.getElementById("form-evaluacion");
  const contenedorPreguntas = document.getElementById("contenedor-preguntas");
  const panelResultado = document.getElementById("panel-resultado");
  const btnReiniciar = document.getElementById("btn-reiniciar");
  let preguntasActuales = [];

  function mezclar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function cargarPreguntasAleatorias() {
    if (!contenedorPreguntas) return;
    preguntasActuales = mezclar(bancoPreguntas).slice(0, 4);
    contenedorPreguntas.innerHTML = preguntasActuales.map((p, idx) => {
      const ops = mezclar(p.opciones)
        .map((o) => `<option value="${o.valor}">${escaparHTML(o.etiqueta)}</option>`)
        .join("");
      return `<div class="campo"><label for="pregunta-${idx}">Pregunta ${idx + 1}: ${escaparHTML(p.texto)}</label><select id="pregunta-${idx}" name="pregunta${idx}" required><option value="">-- Selecciona una respuesta --</option>${ops}</select></div>`;
    }).join("");
  }
  cargarPreguntasAleatorias();

  if (formulario && panelResultado) {
    formulario.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre-estudiante").value.trim();
      const errores = [];
      if (nombre.length < 3) errores.push("Ingresa tu nombre completo (mínimo 3 caracteres).");
      const respuestas = preguntasActuales.map((_, idx) => {
        const val = document.getElementById(`pregunta-${idx}`).value;
        if (!val) errores.push(`Selecciona una respuesta para la Pregunta ${idx + 1}.`);
        return val;
      });
      if (errores.length > 0) {
        panelResultado.className = "panel-resultado error";
        panelResultado.removeAttribute("hidden");
        panelResultado.innerHTML = `<strong>Por favor corrige estos campos:</strong><ul>${errores.map((err) => `<li>${escaparHTML(err)}</li>`).join("")}</ul>`;
        return;
      }
      let aciertos = 0;
      const detalles = preguntasActuales.map((p, idx) => {
        if (respuestas[idx] === p.correcta) { aciertos++; return `Pregunta ${idx + 1}: Correcta. ${p.explicacion}`; }
        return `Pregunta ${idx + 1}: Incorrecta. ${p.explicacion}`;
      });
      const nota = ((aciertos / preguntasActuales.length) * 5).toFixed(1);
      panelResultado.className = "panel-resultado exito";
      panelResultado.removeAttribute("hidden");
      panelResultado.innerHTML = `<strong>Resultado de ${escaparHTML(nombre)}: ${aciertos} de ${preguntasActuales.length} aciertos (Nota: ${nota} / 5.0)</strong><ul>${detalles.map((d) => `<li>${escaparHTML(d)}</li>`).join("")}</ul>`;
    });

    if (btnReiniciar) {
      btnReiniciar.addEventListener("click", () => {
        formulario.reset();
        cargarPreguntasAleatorias();
        panelResultado.setAttribute("hidden", "");
        panelResultado.innerHTML = "";
        panelResultado.className = "panel-resultado";
      });
    }
  }
});
