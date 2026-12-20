document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. SELECTOR DE FONDO ANIMADO TRANQUILO EN LA BARRA SUPERIOR
  // =========================================================================
  const btnFondo = document.getElementById("btn-fondo");
  const imgFondo = document.getElementById("fondo-animado-img");
  const fondosDisponibles = [
    { nombre: "Ondas", archivo: "imagenes/fondo-ondas.svg" },
    { nombre: "Red", archivo: "imagenes/fondo-red.svg" },
    { nombre: "Aurora", archivo: "imagenes/fondo-aurora.svg" },
    { nombre: "Sólido", archivo: "" }
  ];

  let indiceFondo = Number(localStorage.getItem("webfacil-fondo-idx")) || 0;
  if (indiceFondo < 0 || indiceFondo >= fondosDisponibles.length) indiceFondo = 0;

  function aplicarFondo(indice) {
    const seleccionado = fondosDisponibles[indice];
    if (btnFondo) btnFondo.textContent = `Fondo: ${seleccionado.nombre}`;
    if (imgFondo) {
      if (seleccionado.archivo) {
        imgFondo.src = seleccionado.archivo;
        imgFondo.style.opacity = "0.92";
      } else {
        imgFondo.style.opacity = "0";
      }
    }
    localStorage.setItem("webfacil-fondo-idx", String(indice));
  }

  aplicarFondo(indiceFondo);

  if (btnFondo) {
    btnFondo.addEventListener("click", () => {
      indiceFondo = (indiceFondo + 1) % fondosDisponibles.length;
      aplicarFondo(indiceFondo);
    });
  }

  // =========================================================================
  // 2. BUSCADOR RÁPIDO INTERACTIVO EN LA BARRA SUPERIOR
  // =========================================================================
  const buscadorInput = document.getElementById("buscador-rapido");
  const listaResultados = document.getElementById("resultados-busqueda");

  const indiceTemas = [
    { titulo: "HTML5 Semántico (Teoría)", etiqueta: "Módulo 1", destino: "#modulos", tab: "html-teoria" },
    { titulo: "Etiquetas HTML5 clave", etiqueta: "Módulo 1", destino: "#modulos", tab: "html-guia" },
    { titulo: "Código HTML5 accesible", etiqueta: "Código", destino: "#modulos", tab: "html-codigo" },
    { titulo: "Mini-reto HTML5", etiqueta: "Reto", destino: "#modulos", tab: "html-reto" },
    { titulo: "CSS3, Box Model y Variables", etiqueta: "Módulo 2", destino: "#modulos", tab: "css-teoria" },
    { titulo: "Propiedades Flexbox y Grid", etiqueta: "Módulo 2", destino: "#modulos", tab: "css-guia" },
    { titulo: "Código CSS3 responsivo", etiqueta: "Código", destino: "#modulos", tab: "css-codigo" },
    { titulo: "Mini-reto CSS3", etiqueta: "Reto", destino: "#modulos", tab: "css-reto" },
    { titulo: "JavaScript, Eventos y DOM", etiqueta: "Módulo 3", destino: "#modulos", tab: "js-teoria" },
    { titulo: "Métodos del DOM y localStorage", etiqueta: "Módulo 3", destino: "#modulos", tab: "js-guia" },
    { titulo: "Código addEventListener JS", etiqueta: "Código", destino: "#modulos", tab: "js-codigo" },
    { titulo: "Mini-reto JavaScript", etiqueta: "Reto", destino: "#modulos", tab: "js-reto" },
    { titulo: "Laboratorio Flexbox en vivo", etiqueta: "Práctica", destino: "#laboratorio" },
    { titulo: "Autoevaluación aleatoria", etiqueta: "Quiz", destino: "#autoevaluacion" },
    { titulo: "Equipo de Desarrollo (Autores)", etiqueta: "Grupo", destino: "#autores" },
    { titulo: "Recursos oficiales (MDN / W3C)", etiqueta: "Enlaces", destino: "#recursos" }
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
        .filter((item) =>
          item.titulo.toLowerCase().includes(consulta) ||
          item.etiqueta.toLowerCase().includes(consulta)
        )
        .slice(0, 6);

      if (coincidencias.length === 0) {
        listaResultados.innerHTML = `<li><button type="button" disabled>Sin resultados para "${consulta}"</button></li>`;
      } else {
        listaResultados.innerHTML = coincidencias
          .map(
            (item, i) => `
              <li>
                <button type="button" data-idx="${i}">
                  <span>${item.titulo}</span>
                  <span class="etiqueta-res">${item.etiqueta}</span>
                </button>
              </li>
            `
          )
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
      if (!e.target.closest(".buscador-nav")) {
        listaResultados.setAttribute("hidden", "");
      }
    });
  }

  // =========================================================================
  // 3. BARRA DE LECTURA, SCROLL-SPY DEL MENÚ Y BOTÓN "VOLVER ARRIBA"
  // =========================================================================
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
      if (scrollActual > 300) {
        btnArriba.removeAttribute("hidden");
      } else {
        btnArriba.setAttribute("hidden", "");
      }
    }

    // Resaltar enlace activo según la sección visible
    let seccionActual = "inicio";
    secciones.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (scrollActual >= top) {
        seccionActual = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const esActual = link.getAttribute("href") === `#${seccionActual}`;
      link.classList.toggle("activo", esActual);
    });
  });

  if (btnArriba) {
    btnArriba.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================================================================
  // 4. FILTROS DE MÓDULOS POR TECNOLOGÍA
  // =========================================================================
  const botonesFiltro = document.querySelectorAll(".btn-filtro");
  const tarjetasModulo = document.querySelectorAll(".tarjeta-modulo");

  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");

      const filtro = boton.getAttribute("data-filtro");
      tarjetasModulo.forEach((tarjeta) => {
        const categoria = tarjeta.getAttribute("data-categoria");
        tarjeta.style.display = (filtro === "todos" || categoria === filtro) ? "flex" : "none";
      });
    });
  });

  // =========================================================================
  // 5. PESTAÑAS INTERACTIVAS DENTRO DE CADA COLUMNA DE MÓDULO
  // =========================================================================
  tarjetasModulo.forEach((tarjeta) => {
    const botonesTab = tarjeta.querySelectorAll(".tab-btn");
    const panelesTab = tarjeta.querySelectorAll(".panel-tab");

    botonesTab.forEach((boton) => {
      boton.addEventListener("click", () => {
        const objetivo = boton.getAttribute("data-tab");

        botonesTab.forEach((b) => {
          b.classList.remove("activo");
          b.setAttribute("aria-selected", "false");
        });

        panelesTab.forEach((panel) => {
          panel.classList.remove("activo");
          panel.setAttribute("hidden", "");
        });

        boton.classList.add("activo");
        boton.setAttribute("aria-selected", "true");

        const panelActivo = tarjeta.querySelector(`#${objetivo}`);
        if (panelActivo) {
          panelActivo.classList.add("activo");
          panelActivo.removeAttribute("hidden");
        }
      });
    });
  });

  // =========================================================================
  // 6. BOTONES DE COPIAR CÓDIGO EN CADA MÓDULO
  // =========================================================================
  document.querySelectorAll(".btn-copiar").forEach((boton) => {
    boton.addEventListener("click", async () => {
      const idCodigo = boton.getAttribute("data-copiar");
      const bloque = document.getElementById(idCodigo);
      if (!bloque) return;

      try {
        await navigator.clipboard.writeText(bloque.textContent.trim());
        const textoOriginal = boton.textContent;
        boton.textContent = "✓ Copiado";
        setTimeout(() => {
          boton.textContent = textoOriginal;
        }, 1600);
      } catch {
        boton.textContent = "Selecciona y copia";
      }
    });
  });

  // =========================================================================
  // 7. MINI-RETOS INTERACTIVOS DENTRO DE CADA MÓDULO
  // =========================================================================
  document.querySelectorAll(".opciones-reto").forEach((grupo) => {
    const respuestaCorrecta = grupo.getAttribute("data-respuesta");
    const opciones = grupo.querySelectorAll(".btn-opcion-reto");
    const feedback = grupo.parentElement.querySelector(".feedback-reto");

    opciones.forEach((opcion) => {
      opcion.addEventListener("click", () => {
        opciones.forEach((btn) => btn.classList.remove("correcta", "incorrecta"));
        const valor = opcion.getAttribute("data-valor");

        if (valor === respuestaCorrecta) {
          opcion.classList.add("correcta");
          if (feedback) {
            feedback.textContent = "¡Correcto! Dominas este concepto.";
            feedback.style.color = "#34d399";
          }
        } else {
          opcion.classList.add("incorrecta");
          if (feedback) {
            feedback.textContent = "Intenta de nuevo: revisa la pestaña Teoría.";
            feedback.style.color = "#f87171";
          }
        }
      });
    });
  });

  // =========================================================================
  // 8. PROGRESO DE ESTUDIO CON PERSISTENCIA (Y BADGE EN LA BARRA SUPERIOR)
  // =========================================================================
  const botonesCompletar = document.querySelectorAll(".btn-completar");
  const textoProgreso = document.getElementById("texto-progreso");
  const textoProgresoNav = document.getElementById("texto-progreso-nav");
  const rellenoProgreso = document.getElementById("relleno-progreso");
  const totalModulos = botonesCompletar.length;

  let modulosGuardados = [];
  try {
    modulosGuardados = JSON.parse(localStorage.getItem("webfacil-progreso")) || [];
  } catch {
    modulosGuardados = [];
  }

  function actualizarProgreso() {
    const activos = [];
    botonesCompletar.forEach((btn) => {
      if (btn.classList.contains("activo")) {
        activos.push(btn.getAttribute("data-modulo"));
      }
    });

    const completados = activos.length;
    const porcentaje = totalModulos > 0 ? Math.round((completados / totalModulos) * 100) : 0;

    if (textoProgreso) {
      textoProgreso.textContent = `${completados} de ${totalModulos} módulos completados (${porcentaje}%)`;
    }
    if (textoProgresoNav) {
      textoProgresoNav.textContent = `${completados}/${totalModulos}`;
    }
    if (rellenoProgreso) {
      rellenoProgreso.style.width = `${porcentaje}%`;
    }
    localStorage.setItem("webfacil-progreso", JSON.stringify(activos));
  }

  botonesCompletar.forEach((boton) => {
    const idModulo = boton.getAttribute("data-modulo");
    const tarjeta = boton.closest(".tarjeta-modulo");

    if (modulosGuardados.includes(idModulo)) {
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

  // =========================================================================
  // 9. LABORATORIO INTERACTIVO EN VIVO (CSS + DOM)
  // =========================================================================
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

    if (salidaCssLab) {
      salidaCssLab.textContent = `display: flex; justify-content: ${justify}; border-radius: ${radio}px;`;
    }
  }

  if (labJustify) labJustify.addEventListener("change", actualizarLaboratorio);
  if (labRadio) labRadio.addEventListener("input", actualizarLaboratorio);
  if (labTexto) labTexto.addEventListener("input", actualizarLaboratorio);

  // =========================================================================
  // 10. EVALUACIÓN ALEATORIA (BANCO DE 15 PREGUNTAS -> ELIGE 4 AL AZAR)
  // =========================================================================
  const bancoPreguntas = [
    {
      texto: "¿Cuál es la función principal de HTML5 en una página web?",
      opciones: [
        { valor: "estilos", etiqueta: "Definir colores, márgenes y animaciones visuales" },
        { valor: "estructura", etiqueta: "Estructurar el contenido y la semántica del documento" },
        { valor: "servidor", etiqueta: "Administrar bases de datos en el servidor" }
      ],
      correcta: "estructura",
      explicacion: "HTML5 define la estructura y el significado semántico del contenido."
    },
    {
      texto: "¿Qué atributo vincula una etiqueta <label> con el identificador de un campo?",
      opciones: [
        { valor: "for", etiqueta: "El atributo for" },
        { valor: "href", etiqueta: "El atributo href" },
        { valor: "src", etiqueta: "El atributo src" }
      ],
      correcta: "for",
      explicacion: "El atributo 'for' enlaza <label> con el 'id' del campo correspondiente."
    },
    {