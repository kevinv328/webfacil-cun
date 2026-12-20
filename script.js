document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. BARRA DE PROGRESO DE LECTURA Y BOTÓN "VOLVER ARRIBA"
  // =========================================================================
  const barraProgreso = document.getElementById("barra-progreso");
  const btnArriba = document.getElementById("btn-arriba");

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
  });

  if (btnArriba) {
    btnArriba.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================================================================
  // 2. FILTROS DE MÓDULOS POR TECNOLOGÍA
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
  // 3. PESTAÑAS INTERACTIVAS DENTRO DE CADA COLUMNA DE MÓDULO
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
  // 4. BOTONES DE COPIAR CÓDIGO EN CADA MÓDULO
  // =========================================================================
  const botonesCopiar = document.querySelectorAll(".btn-copiar");
  botonesCopiar.forEach((boton) => {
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
  // 5. MINI-RETOS INTERACTIVOS DENTRO DE CADA MÓDULO
  // =========================================================================
  const gruposReto = document.querySelectorAll(".opciones-reto");
  gruposReto.forEach((grupo) => {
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
  // 6. PROGRESO DE ESTUDIO CON PERSISTENCIA (localStorage)
  // =========================================================================
  const botonesCompletar = document.querySelectorAll(".btn-completar");
  const textoProgreso = document.getElementById("texto-progreso");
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
  // 7. LABORATORIO INTERACTIVO EN VIVO (CSS + DOM)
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

    const cajas = contenedorLab.querySelectorAll(".caja-lab");
    cajas.forEach((caja, idx) => {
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
  // 8. EVALUACIÓN ALEATORIA (BANCO DE 15 PREGUNTAS -> ELIGE 4 AL AZAR)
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
      texto: "¿Qué etiqueta HTML5 es la más adecuada para el menú principal de navegación?",
      opciones: [
        { valor: "nav", etiqueta: "<nav>" },
        { valor: "footer", etiqueta: "<footer>" },
        { valor: "span", etiqueta: "<span>" }
      ],
      correcta: "nav",
      explicacion: "<nav> identifica de forma semántica los bloques de enlaces de navegación."
    },
    {
      texto: "¿Para qué sirve el atributo 'alt' en una etiqueta <img>?",
      opciones: [
        { valor: "altura", etiqueta: "Definir la altura exacta en píxeles" },
        { valor: "accesibilidad", etiqueta: "Ofrecer texto alternativo para accesibilidad y si falla la imagen" },
        { valor: "enlace", etiqueta: "Convertir la imagen en un enlace externo" }
      ],
      correcta: "accesibilidad",
      explicacion: "El atributo 'alt' describe la imagen para lectores de pantalla y motores de búsqueda."
    },
    {
      texto: "¿Qué etiqueta agrupa visual y semánticamente campos relacionados dentro de un formulario?",
      opciones: [
        { valor: "fieldset", etiqueta: "<fieldset>" },
        { valor: "article", etiqueta: "<article>" },
        { valor: "header", etiqueta: "<header>" }
      ],
      correcta: "fieldset",
      explicacion: "<fieldset> agrupa controles de formulario y suele acompañarse de <legend>."
    },
    {
      texto: "¿Qué propiedad de CSS permite crear cuadrículas de filas y columnas?",
      opciones: [
        { valor: "grid", etiqueta: "display: grid;" },
        { valor: "block", etiqueta: "display: block;" },
        { valor: "float", etiqueta: "float: center;" }
      ],
      correcta: "grid",
      explicacion: "CSS Grid (display: grid) organiza elementos en dos dimensiones: filas y columnas."
    },
    {
      texto: "¿Qué regla de CSS se utiliza para adaptar el diseño a celulares y tabletas?",
      opciones: [
        { valor: "media", etiqueta: "@media" },
        { valor: "import", etiqueta: "@import" },
        { valor: "font", etiqueta: "@font-face" }
      ],
      correcta: "media",
      explicacion: "Las consultas de medios (@media) aplican estilos según el ancho de la pantalla."
    },
    {
      texto: "¿Dónde se declaran habitualmente las variables globales de color en CSS?",
      opciones: [
        { valor: "root", etiqueta: "Dentro del selector :root" },
        { valor: "head", etiqueta: "Dentro de la etiqueta <head>" },
        { valor: "script", etiqueta: "Dentro de script.js" }
      ],
      correcta: "root",
      explicacion: "El selector :root permite definir variables CSS reutilizables en todo el documento."
    },
    {
      texto: "¿Qué valor de 'box-sizing' evita que el padding y el borde aumenten el ancho total?",
      opciones: [
        { valor: "border-box", etiqueta: "border-box" },
        { valor: "content-box", etiqueta: "content-box" },
        { valor: "auto-box", etiqueta: "auto-box" }
      ],
      correcta: "border-box",
      explicacion: "box-sizing: border-box incluye el padding y el borde dentro del ancho definido."
    },
    {
      texto: "¿Qué propiedad de Flexbox alinea los elementos horizontalmente en el eje principal?",
      opciones: [
        { valor: "justify-content", etiqueta: "justify-content" },
        { valor: "text-decoration", etiqueta: "text-decoration" },
        { valor: "font-weight", etiqueta: "font-weight" }
      ],
      correcta: "justify-content",
      explicacion: "justify-content controla la distribución de los elementos a lo largo del eje principal."
    },
    {
      texto: "¿Qué método de JavaScript permite escuchar eventos como clics o envíos de formulario?",
      opciones: [
        { valor: "querySelector", etiqueta: "document.querySelector()" },
        { valor: "addEventListener", etiqueta: "elemento.addEventListener()" },
        { valor: "parseInt", etiqueta: "Number.parseInt()" }
      ],
      correcta: "addEventListener",
      explicacion: "addEventListener() asocia funciones a eventos del usuario en el DOM."
    },
    {
      texto: "¿Para qué sirve evento.preventDefault() al enviar un formulario con JavaScript?",
      opciones: [
        { valor: "recargar", etiqueta: "Evitar que la página se recargue automáticamente" },
        { valor: "borrar", etiqueta: "Borrar todos los archivos del proyecto" },
        { valor: "cerrar", etiqueta: "Cerrar la pestaña del navegador" }
      ],
      correcta: "recargar",
      explicacion: "preventDefault() detiene el envío tradicional para validar y mostrar resultados sin recargar."
    },
    {
      texto: "¿Qué herramienta del navegador permite guardar el progreso del estudiante al recargar?",
      opciones: [
        { valor: "localStorage", etiqueta: "localStorage" },
        { valor: "console.log", etiqueta: "console.log" },
        { valor: "Math.random", etiqueta: "Math.random" }
      ],
      correcta: "localStorage",
      explicacion: "localStorage almacena pares clave-valor de forma persistente en el navegador."
    },
    {
      texto: "¿Qué método de classList agrega una clase si no existe y la quita si ya existe?",
      opciones: [
        { valor: "toggle", etiqueta: "classList.toggle()" },
        { valor: "push", etiqueta: "classList.push()" },
        { valor: "split", etiqueta: "classList.split()" }
      ],
      correcta: "toggle",
      explicacion: "classList.toggle() alterna una clase CSS con una sola línea de código."
    },
    {
      texto: "¿Qué propiedad actualiza el texto interno de un elemento HTML de forma segura?",
      opciones: [
        { valor: "textContent", etiqueta: "elemento.textContent" },
        { valor: "style.color", etiqueta: "elemento.style.color" },
        { valor: "href", etiqueta: "elemento.href" }
      ],
      correcta: "textContent",
      explicacion: "textContent cambia el texto plano de un elemento sin interpretar etiquetas HTML."
    }
  ];

  const formulario = document.getElementById("form-evaluacion");
  const contenedorPreguntas = document.getElementById("contenedor-preguntas");
  const panelResultado = document.getElementById("panel-resultado");
  const btnReiniciar = document.getElementById("btn-reiniciar");
  let preguntasActuales = [];

  function mezclarArray(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function cargarPreguntasAleatorias() {
    if (!contenedorPreguntas) return;
    preguntasActuales = mezclarArray(bancoPreguntas).slice(0, 4);

    contenedorPreguntas.innerHTML = preguntasActuales
      .map((pregunta, indice) => {
        const opcionesMezcladas = mezclarArray(pregunta.opciones);
        const opcionesHTML = opcionesMezcladas
          .map((op) => `<option value="${op.valor}">${op.etiqueta}</option>`)
          .join("");

        return `
          <div class="campo">
            <label for="pregunta-${indice}">Pregunta ${indice + 1}: ${pregunta.texto}</label>
            <select id="pregunta-${indice}" name="pregunta${indice}" required>
              <option value="">-- Selecciona una respuesta --</option>
              ${opcionesHTML}
            </select>
          </div>
        `;
      })
      .join("");
  }

  cargarPreguntasAleatorias();

  if (formulario && panelResultado) {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nombre = document.getElementById("nombre-estudiante").value.trim();
      const errores = [];

      if (nombre.length < 3) {
        errores.push("Ingresa tu nombre completo (mínimo 3 caracteres).");
      }

      const respuestasUsuario = preguntasActuales.map((_, indice) => {
        const valor = document.getElementById(`pregunta-${indice}`).value;
        if (!valor) {
          errores.push(`Selecciona una respuesta para la Pregunta ${indice + 1}.`);
        }
        return valor;
      });

      if (errores.length > 0) {
        mostrarMensajeError(errores);
        return;
      }

      let aciertos = 0;
      const retroalimentacion = preguntasActuales.map((pregunta, indice) => {
        if (respuestasUsuario[indice] === pregunta.correcta) {
          aciertos++;
          return `Pregunta ${indice + 1}: Correcta. ${pregunta.explicacion}`;
        }
        return `Pregunta ${indice + 1}: Incorrecta. ${pregunta.explicacion}`;
      });

      const notaFinal = ((aciertos / preguntasActuales.length) * 5).toFixed(1);
      mostrarResultadoFinal(nombre, aciertos, preguntasActuales.length, notaFinal, retroalimentacion);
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

  function mostrarMensajeError(listaErrores) {
    panelResultado.className = "panel-resultado error";
    panelResultado.removeAttribute("hidden");
    const items = listaErrores.map((err) => `<li>${err}</li>`).join("");
    panelResultado.innerHTML = `
      <strong>Por favor corrige los siguientes campos antes de calificar:</strong>
      <ul>${items}</ul>
    `;
  }

  function mostrarResultadoFinal(nombre, aciertos, total, notaFinal, detalles) {
    panelResultado.className = "panel-resultado exito";
    panelResultado.removeAttribute("hidden");
    const items = detalles.map((linea) => `<li>${linea}</li>`).join("");
    panelResultado.innerHTML = `
      <strong>Resultado de ${nombre}: ${aciertos} de ${total} aciertos (Nota: ${notaFinal} / 5.0)</strong>
      <ul>${items}</ul>
    `;
  }
});