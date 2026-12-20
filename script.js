document.addEventListener("DOMContentLoaded", () => {
  function escaparHTML(texto) {
    return texto
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 1. FONDOS ANIMADOS AUTOMÁTICOS (CAMBIAN CADA 30 SEGUNDOS SIN BOTÓN)
  // =========================================================================
  const imgFondo = document.getElementById("fondo-animado-img");
  const listaFondosAnimados = [
    "imagenes/fondo-ondas.svg",
    "imagenes/fondo-siluetas.svg",
    "imagenes/fondo-red.svg",
    "imagenes/fondo-aurora.svg"
  ];
  let indiceFondoAuto = 0;

  if (imgFondo) {
    setInterval(() => {
      indiceFondoAuto = (indiceFondoAuto + 1) % listaFondosAnimados.length;
      imgFondo.style.opacity = "0.2";
      setTimeout(() => {
        imgFondo.src = listaFondosAnimados[indiceFondoAuto];
        imgFondo.style.opacity = "0.92";
      }, 600);
    }, 30000);
  }

  // =========================================================================
  // 2. BUSCADOR RÁPIDO EN LA BARRA SUPERIOR
  // =========================================================================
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
    { titulo: "Autores del proyecto", etiqueta: "Grupo", destino: "#autores" },
    { titulo: "Videojuego Arcade Caza-Código", etiqueta: "Juego", destino: "#arcade" }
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

  // =========================================================================
  // 3. BARRA DE LECTURA, SCROLL-SPY Y BOTÓN VOLVER ARRIBA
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

  // =========================================================================
  // 4. FILTROS, PESTAÑAS, COPIAR CÓDIGO Y MINI-RETOS DE MÓDULOS
  // =========================================================================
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

  // =========================================================================
  // 5. PROGRESO GUARDADO (localStorage)
  // =========================================================================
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

  // =========================================================================
  // 6. LABORATORIO EN VIVO AVANZADO (FORMAS, TEXTURAS, COLORES, BRILLO Y DOM)
  // =========================================================================
  const labDirection = document.getElementById("lab-direction");
  const labJustify = document.getElementById("lab-justify");
  const labForma = document.getElementById("lab-forma");
  const labTextura = document.getElementById("lab-textura");
  const labColor1 = document.getElementById("lab-color-1");
  const labColor2 = document.getElementById("lab-color-2");
  const labBorde = document.getElementById("lab-borde");
  const labTexto = document.getElementById("lab-texto");
  const labGap = document.getElementById("lab-gap");
  const labRadio = document.getElementById("lab-radio");
  const labRotar = document.getElementById("lab-rotar");
  const labEscala = document.getElementById("lab-escala");
  const labBrillo = document.getElementById("lab-brillo");

  const valorGap = document.getElementById("valor-gap");
  const valorRadio = document.getElementById("valor-radio");
  const valorRotar = document.getElementById("valor-rotar");
  const valorEscala = document.getElementById("valor-escala");
  const valorBrillo = document.getElementById("valor-brillo");
  const contadorCajas = document.getElementById("lab-contador-cajas");

  const btnLabAgregar = document.getElementById("lab-agregar");
  const btnLabQuitar = document.getElementById("lab-quitar");
  const btnLabAnimar = document.getElementById("lab-animar");
  const btnLabAleatorio = document.getElementById("lab-aleatorio");
  const btnLabReset = document.getElementById("lab-reset");
  const btnLabCopiar = document.getElementById("lab-copiar-css");
  const contenedorLab = document.getElementById("contenedor-lab");
  const salidaCssLab = document.getElementById("lab-css-salida");

  const clasesForma = [
    "forma-pildora", "forma-circulo", "forma-hexagono",
    "forma-diamante", "forma-inclinado", "forma-octagono"
  ];

  let labAnimado = false;

  function construirFondoTextura(textura, c1, c2) {
    const grad = `linear-gradient(135deg, ${c1}, ${c2})`;
    switch (textura) {
      case "cuadricula":
        return {
          bgImage: `linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px), ${grad}`,
          bgSize: "14px 14px, 14px 14px, 100% 100%",
          backdrop: "none",
          cssExtra: "background-size: 14px 14px;"
        };
      case "puntos":
        return {
          bgImage: `radial-gradient(rgba(255,255,255,0.28) 1.6px, transparent 1.6px), ${grad}`,
          bgSize: "12px 12px, 100% 100%",
          backdrop: "none",
          cssExtra: "background-image: radial-gradient(...);"
        };
      case "rayas":
        return {
          bgImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 6px, transparent 6px, transparent 12px), ${grad}`,
          bgSize: "auto, 100% 100%",
          backdrop: "none",
          cssExtra: "background-image: repeating-linear-gradient(45deg, ...);"
        };
      case "malla":
        return {
          bgImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.11) 0 2px, transparent 2px 10px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 10px), ${grad}`,
          bgSize: "auto, auto, 100% 100%",
          backdrop: "none",
          cssExtra: "background-image: crosshatch-malla;"
        };
      case "cristal":
        return {
          bgImage: `linear-gradient(135deg, ${c1}55, ${c2}44)`,
          bgSize: "100% 100%",
          backdrop: "blur(8px)",
          cssExtra: "backdrop-filter: blur(8px);"
        };
      default:
        return {
          bgImage: grad,
          bgSize: "100% 100%",
          backdrop: "none",
          cssExtra: ""
        };
    }
  }

  function actualizarLaboratorio() {
    if (!contenedorLab) return;
    const direction = labDirection ? labDirection.value : "row";
    const justify = labJustify ? labJustify.value : "center";
    const forma = labForma ? labForma.value : "rectangulo";
    const textura = labTextura ? labTextura.value : "lisa";
    const c1 = labColor1 ? labColor1.value : "#2563eb";
    const c2 = labColor2 ? labColor2.value : "#14b8a6";
    const borde = labBorde ? labBorde.value : "none";
    const gap = labGap ? labGap.value : "16";
    const radio = labRadio ? labRadio.value : "12";
    const rotar = labRotar ? labRotar.value : "0";
    const escala = labEscala ? labEscala.value : "100";
    const brillo = labBrillo ? labBrillo.value : "8";
    const textoBase = labTexto && labTexto.value.trim() ? labTexto.value.trim() : "Bloque";

    contenedorLab.style.flexDirection = direction;
    contenedorLab.style.justifyContent = justify;
    contenedorLab.style.gap = `${gap}px`;

    if (valorGap) valorGap.textContent = `${gap}px`;
    if (valorRadio) valorRadio.textContent = `${radio}px`;
    if (valorRotar) valorRotar.textContent = `${rotar}°`;
    if (valorEscala) valorEscala.textContent = `${escala}%`;
    if (valorBrillo) valorBrillo.textContent = `${brillo}px`;

    const tex = construirFondoTextura(textura, c1, c2);
    const wraps = contenedorLab.querySelectorAll(".caja-lab-wrap");
    if (contadorCajas) contadorCajas.textContent = String(wraps.length);

    wraps.forEach((wrap, idx) => {
      const caja = wrap.querySelector(".caja-lab");
      if (!caja) return;

      wrap.style.transform = `rotate(${rotar}deg) scale(${(Number(escala) / 100).toFixed(2)})`;
      wrap.style.filter = Number(brillo) > 0 ? `drop-shadow(0 0 ${brillo}px ${c1}99)` : "none";
      wrap.classList.toggle("animada", labAnimado);
      wrap.style.animationDelay = `${idx * 0.16}s`;

      caja.classList.remove(...clasesForma);
      if (forma !== "rectangulo") caja.classList.add(`forma-${forma}`);

      caja.style.borderRadius = `${radio}px`;
      caja.style.backgroundImage = tex.bgImage;
      caja.style.backgroundSize = tex.bgSize;
      caja.style.backdropFilter = tex.backdrop;
      caja.style.border = textura === "cristal" && borde === "none" ? "1.5px solid rgba(255,255,255,0.45)" : borde;
      caja.textContent = `${textoBase} ${idx + 1}`;
    });

    if (salidaCssLab) {
      const partes = [
        `display: flex;`,
        `flex-direction: ${direction};`,
        `justify-content: ${justify};`,
        `gap: ${gap}px;`,
        `background: linear-gradient(135deg, ${c1}, ${c2});`,
        forma === "rectangulo" ? `border-radius: ${radio}px;` : `/* forma: ${forma} */`,
        rotar !== "0" || escala !== "100" ? `transform: rotate(${rotar}deg) scale(${(Number(escala) / 100).toFixed(2)});` : "",
        Number(brillo) > 0 ? `filter: drop-shadow(0 0 ${brillo}px ${c1});` : "",
        borde !== "none" ? `border: ${borde};` : "",
        tex.cssExtra
      ].filter(Boolean);
      salidaCssLab.textContent = partes.join(" ");
    }
  }

  [labDirection, labJustify, labForma, labTextura, labBorde].forEach((el) => {
    if (el) el.addEventListener("change", actualizarLaboratorio);
  });
  [labColor1, labColor2, labGap, labRadio, labRotar, labEscala, labBrillo, labTexto].forEach((el) => {
    if (el) el.addEventListener("input", actualizarLaboratorio);
  });

  document.querySelectorAll(".swatch-lab").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (labColor1) labColor1.value = btn.getAttribute("data-c1");
      if (labColor2) labColor2.value = btn.getAttribute("data-c2");
      actualizarLaboratorio();
    });
  });

  if (btnLabAgregar && contenedorLab) {
    btnLabAgregar.addEventListener("click", () => {
      if (contenedorLab.querySelectorAll(".caja-lab-wrap").length >= 6) return;
      const wrap = document.createElement("div");
      wrap.className = "caja-lab-wrap";
      const caja = document.createElement("div");
      caja.className = "caja-lab";
      wrap.appendChild(caja);
      contenedorLab.appendChild(wrap);
      actualizarLaboratorio();
    });
  }

  if (btnLabQuitar && contenedorLab) {
    btnLabQuitar.addEventListener("click", () => {
      const wraps = contenedorLab.querySelectorAll(".caja-lab-wrap");
      if (wraps.length <= 1) return;
      wraps[wraps.length - 1].remove();
      actualizarLaboratorio();
    });
  }

  if (btnLabAnimar) {
    btnLabAnimar.addEventListener("click", () => {
      labAnimado = !labAnimado;
      btnLabAnimar.classList.toggle("activo", labAnimado);
      btnLabAnimar.setAttribute("aria-pressed", labAnimado ? "true" : "false");
      btnLabAnimar.textContent = labAnimado ? "✦ Detener animación" : "✦ Animar cajas";
      actualizarLaboratorio();
    });
  }

  if (btnLabAleatorio) {
    btnLabAleatorio.addEventListener("click", () => {
      const formas = ["rectangulo", "pildora", "circulo", "hexagono", "diamante", "inclinado", "octagono"];
      const texturas = ["lisa", "cuadricula", "puntos", "rayas", "malla", "cristal"];
      const paresColor = [
        ["#2563eb", "#0ea5e9"], ["#7c3aed", "#ec4899"], ["#059669", "#14b8a6"],
        ["#ea580c", "#f59e0b"], ["#0284c7", "#6366f1"], ["#db2777", "#8b5cf6"]
      ];
      const par = paresColor[Math.floor(Math.random() * paresColor.length)];
      if (labForma) labForma.value = formas[Math.floor(Math.random() * formas.length)];
      if (labTextura) labTextura.value = texturas[Math.floor(Math.random() * texturas.length)];
      if (labColor1) labColor1.value = par[0];
      if (labColor2) labColor2.value = par[1];
      if (labRadio) labRadio.value = String(Math.floor(Math.random() * 34));
      if (labRotar) labRotar.value = String(Math.floor(Math.random() * 25) - 12);
      if (labBrillo) labBrillo.value = String(6 + Math.floor(Math.random() * 18));
      actualizarLaboratorio();
    });
  }

  if (btnLabReset && contenedorLab) {
    btnLabReset.addEventListener("click", () => {
      if (labDirection) labDirection.value = "row";
      if (labJustify) labJustify.value = "center";
      if (labForma) labForma.value = "rectangulo";
      if (labTextura) labTextura.value = "lisa";
      if (labColor1) labColor1.value = "#2563eb";
      if (labColor2) labColor2.value = "#14b8a6";
      if (labBorde) labBorde.value = "none";
      if (labGap) labGap.value = "16";
      if (labRadio) labRadio.value = "12";
      if (labRotar) labRotar.value = "0";
      if (labEscala) labEscala.value = "100";
      if (labBrillo) labBrillo.value = "8";
      if (labTexto) labTexto.value = "Bloque Web";
      labAnimado = false;
      if (btnLabAnimar) {
        btnLabAnimar.classList.remove("activo");
        btnLabAnimar.setAttribute("aria-pressed", "false");
        btnLabAnimar.textContent = "✦ Animar cajas";
      }
      contenedorLab.innerHTML = '<div class="caja-lab-wrap"><div class="caja-lab">Bloque Web 1</div></div><div class="caja-lab-wrap"><div class="caja-lab">Bloque Web 2</div></div><div class="caja-lab-wrap"><div class="caja-lab">Bloque Web 3</div></div>';
      actualizarLaboratorio();
    });
  }

  if (btnLabCopiar && salidaCssLab) {
    btnLabCopiar.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(salidaCssLab.textContent.trim());
        const orig = btnLabCopiar.textContent;
        btnLabCopiar.textContent = "✓ Copiado";
        setTimeout(() => { btnLabCopiar.textContent = orig; }, 1500);
      } catch {
        btnLabCopiar.textContent = "Copia manual";
      }
    });
  }

  actualizarLaboratorio();

  // =========================================================================
  // 7. EVALUACIÓN ALEATORIA (15 PREGUNTAS -> 4 AL AZAR)
  // =========================================================================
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

  // =========================================================================
  // 8. VIDEOJUEGO ARCADE CAZA-CÓDIGO (CON LOS 3 AUTORES COMO PERSONAJES)
  // =========================================================================
  const canvas = document.getElementById("canvas-arcade");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const overlay = document.getElementById("overlay-arcade");
  const overlayTitulo = document.getElementById("overlay-titulo");
  const overlayTexto = document.getElementById("overlay-texto");
  const btnIniciar = document.getElementById("btn-iniciar-arcade");
  const elPuntos = document.getElementById("arcade-puntos");
  const elRecord = document.getElementById("arcade-record");
  const elVidas = document.getElementById("arcade-vidas");
  const elNivel = document.getElementById("arcade-nivel");
  const btnsPersonaje = document.querySelectorAll(".btn-personaje");
  const btnIzq = document.getElementById("btn-izq-arcade");
  const btnDer = document.getElementById("btn-der-arcade");

  if (canvas && ctx) {
    const personajes = {
      kevin: { nombre: "Kevin", color: "#38bdf8", src: "imagenes/avatar-kevin.svg", img: new Image() },
      carlos: { nombre: "Carlos", color: "#14b8a6", src: "imagenes/avatar-carlos.svg", img: new Image() },
      giselle: { nombre: "Giselle", color: "#a855f7", src: "imagenes/avatar-giselle.svg", img: new Image() }
    };
    Object.values(personajes).forEach((p) => { p.img.src = p.src; });

    let personajeActual = "kevin";
    let jugando = false;
    let puntos = 0;
    let record = Number(localStorage.getItem("webfacil-arcade-record")) || 0;
    let vidas = 3;
    let nivel = 1;
    let jugadorX = canvas.width / 2;
    const jugadorY = canvas.height - 52;
    const jugadorRadio = 28;
    const velocidadJugador = 7.2;

    let movIzq = false;
    let movDer = false;
    let objetos = [];
    let particulas = [];
    let frameCount = 0;
    let animId = null;

    if (elRecord) elRecord.textContent = String(record);

    btnsPersonaje.forEach((btn) => {
      btn.addEventListener("click", () => {
        btnsPersonaje.forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");
        personajeActual = btn.getAttribute("data-personaje");
        if (!jugando) dibujarEscenaBase();
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") movIzq = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") movDer = true;
    });
    window.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") movIzq = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") movDer = false;
    });

    function vincularBotonTactil(btn, setter) {
      if (!btn) return;
      btn.addEventListener("mousedown", () => setter(true));
      btn.addEventListener("mouseup", () => setter(false));
      btn.addEventListener("mouseleave", () => setter(false));
      btn.addEventListener("touchstart", (e) => { e.preventDefault(); setter(true); }, { passive: false });
      btn.addEventListener("touchend", () => setter(false));
    }
    vincularBotonTactil(btnIzq, (v) => { movIzq = v; });
    vincularBotonTactil(btnDer, (v) => { movDer = v; });

    function crearParticulas(x, y, color) {
      for (let i = 0; i < 10; i++) {
        particulas.push({
          x, y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          vida: 24,
          color
        });
      }
    }

    function actualizarHUD() {
      if (elPuntos) elPuntos.textContent = String(puntos);
      if (elRecord) elRecord.textContent = String(record);
      if (elVidas) elVidas.textContent = "♥".repeat(Math.max(0, vidas));
      if (elNivel) elNivel.textContent = String(nivel);
    }

    function generarObjeto() {
      const esBug = Math.random() < Math.min(0.28 + nivel * 0.03, 0.48);
      const tiposBuenos = [
        { texto: "<HTML>", color: "#fb923c", pts: 10 },
        { texto: "{CSS}", color: "#60a5fa", pts: 15 },
        { texto: "JS()", color: "#2dd4bf", pts: 20 }
      ];
      const tiposBugs = [
        { texto: "BUG", color: "#ef4444", pts: 0 },
        { texto: "404", color: "#f43f5e", pts: 0 }
      ];
      const plantilla = esBug
        ? tiposBugs[Math.floor(Math.random() * tiposBugs.length)]
        : tiposBuenos[Math.floor(Math.random() * tiposBuenos.length)];

      objetos.push({
        x: 42 + Math.random() * (canvas.width - 84),
        y: -24,
        w: 66,
        h: 28,
        vy: 2.3 + Math.random() * 1.4 + nivel * 0.38,
        esBug,
        texto: plantilla.texto,
        color: plantilla.color,
        pts: plantilla.pts
      });
    }

    function dibujarEscenaBase() {
      ctx.fillStyle = "#050811";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Cuadrícula sutil de fondo
      ctx.strokeStyle = "rgba(38, 52, 73, 0.35)";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 38) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 38) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Personaje
      const p = personajes[personajeActual];
      ctx.save();
      ctx.beginPath();
      ctx.arc(jugadorX, jugadorY, jugadorRadio + 3, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(jugadorX, jugadorY, jugadorRadio, 0, Math.PI * 2);
      ctx.clip();
      if (p.img.complete && p.img.naturalWidth > 0) {
        ctx.drawImage(p.img, jugadorX - jugadorRadio, jugadorY - jugadorRadio, jugadorRadio * 2, jugadorRadio * 2);
      } else {
        ctx.fillStyle = "#0f172a";
        ctx.fill();
      }
      ctx.restore();

      // Nombre debajo del personaje
      ctx.fillStyle = p.color;
      ctx.font = "bold 12px Segoe UI, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.nombre, jugadorX, jugadorY + jugadorRadio + 16);
    }

    function terminarPartida() {
      jugando = false;
      if (animId) cancelAnimationFrame(animId);
      if (puntos > record) {
        record = puntos;
        localStorage.setItem("webfacil-arcade-record", String(record));
      }
      actualizarHUD();
      if (overlayTitulo) overlayTitulo.textContent = `Fin de la partida · ${puntos} pts`;
      if (overlayTexto) overlayTexto.innerHTML = `Jugaste con <strong>${personajes[personajeActual].nombre}</strong>. Tu récord actual es <strong>${record} puntos</strong>. ¿Intentas superarlo?`;
      if (btnIniciar) btnIniciar.textContent = "Jugar de nuevo";
      if (overlay) overlay.removeAttribute("hidden");
    }

    function bucleJuego() {
      if (!jugando) return;
      frameCount++;

      if (movIzq) jugadorX = Math.max(jugadorRadio + 8, jugadorX - velocidadJugador);
      if (movDer) jugadorX = Math.min(canvas.width - jugadorRadio - 8, jugadorX + velocidadJugador);

      const tasaSpawn = Math.max(22, 54 - nivel * 4);
      if (frameCount % tasaSpawn === 0) generarObjeto();

      dibujarEscenaBase();

      // Actualizar y dibujar objetos
      for (let i = objetos.length - 1; i >= 0; i--) {
        const o = objetos[i];
        o.y += o.vy;

        // Dibujar ficha
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = o.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = o.color;
        ctx.font = "bold 13px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(o.texto, o.x, o.y + 1);

        // Colisión con el jugador
        const dx = Math.abs(o.x - jugadorX);
        const dy = Math.abs(o.y - jugadorY);
        if (dx < o.w / 2 + jugadorRadio - 6 && dy < o.h / 2 + jugadorRadio - 6) {
          if (o.esBug) {
            vidas--;
            crearParticulas(o.x, o.y, "#ef4444");
            if (vidas <= 0) {
              objetos.splice(i, 1);
              terminarPartida();
              return;
            }
          } else {
            puntos += o.pts;
            nivel = 1 + Math.floor(puntos / 100);
            if (puntos > record) {
              record = puntos;
              localStorage.setItem("webfacil-arcade-record", String(record));
            }
            crearParticulas(o.x, o.y, o.color);
          }
          actualizarHUD();
          objetos.splice(i, 1);
          continue;
        }

        if (o.y > canvas.height + 30) objetos.splice(i, 1);
      }

      // Partículas
      for (let i = particulas.length - 1; i >= 0; i--) {
        const pt = particulas[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vida--;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0, pt.vida / 24);
        ctx.fillRect(pt.x, pt.y, 4, 4);
        ctx.globalAlpha = 1;
        if (pt.vida <= 0) particulas.splice(i, 1);
      }

      animId = requestAnimationFrame(bucleJuego);
    }

    if (btnIniciar) {
      btnIniciar.addEventListener("click", () => {
        puntos = 0;
        vidas = 3;
        nivel = 1;
        objetos = [];
        particulas = [];
        jugadorX = canvas.width / 2;
        frameCount = 0;
        jugando = true;
        actualizarHUD();
        if (overlay) overlay.setAttribute("hidden", "");
        bucleJuego();
      });
    }

    dibujarEscenaBase();
  }
});
