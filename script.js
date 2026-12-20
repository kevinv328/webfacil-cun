document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. MODO OSCURO PREDETERMINADO CON MEMORIA (localStorage)
  // =========================================================================
  const btnTema = document.getElementById("btn-tema");
  if (btnTema) {
    const temaGuardado = localStorage.getItem("webfacil-tema");
    if (temaGuardado === "claro") {
      document.body.classList.remove("modo-oscuro");
      btnTema.textContent = "🌙 Modo oscuro";
    } else {
      document.body.classList.add("modo-oscuro");
      btnTema.textContent = "☀️ Modo claro";
    }

    btnTema.addEventListener("click", () => {
      const esOscuro = document.body.classList.toggle("modo-oscuro");
      btnTema.textContent = esOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
      localStorage.setItem("webfacil-tema", esOscuro ? "oscuro" : "claro");
    });
  }

  // =========================================================================
  // 2. BARRA DE PROGRESO DE LECTURA Y BOTÓN "VOLVER ARRIBA"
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
  // 3. FILTROS DE MÓDULOS POR TECNOLOGÍA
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
        tarjeta.style.display = (filtro === "todos" || categoria === filtro) ? "block" : "none";
      });
    });
  });

  // =========================================================================
  // 4. PROGRESO DE ESTUDIO (MARCAR MÓDULOS COMPLETADOS)
  // =========================================================================
  const botonesCompletar = document.querySelectorAll(".btn-completar");
  const textoProgreso = document.getElementById("texto-progreso");
  const rellenoProgreso = document.getElementById("relleno-progreso");
  const totalModulos = botonesCompletar.length;

  function actualizarProgreso() {
    const completados = document.querySelectorAll(".btn-completar.activo").length;
    const porcentaje = totalModulos > 0 ? Math.round((completados / totalModulos) * 100) : 0;
    if (textoProgreso) {
      textoProgreso.textContent = `${completados} de ${totalModulos} módulos completados (${porcentaje}%)`;
    }
    if (rellenoProgreso) {
      rellenoProgreso.style.width = `${porcentaje}%`;
    }
  }

  botonesCompletar.forEach((boton) => {
    boton.addEventListener("click", () => {
      const activo = boton.classList.toggle("activo");
      const tarjeta = boton.closest(".tarjeta-modulo");

      boton.setAttribute("aria-pressed", activo ? "true" : "false");
      boton.textContent = activo ? "✓ Completado" : "Marcar visto";
      if (tarjeta) tarjeta.classList.toggle("completado", activo);

      actualizarProgreso();
    });
  });

  // =========================================================================
  // 5. MOSTRAR U OCULTAR GUÍA AMPLIADA EN CADA MÓDULO
  // =========================================================================
  const botonesDetalle = document.querySelectorAll(".boton-detalle");

  botonesDetalle.forEach((boton) => {
    boton.addEventListener("click", () => {
      const idObjetivo = boton.getAttribute("data-objetivo");
      const panelDetalle = document.getElementById(idObjetivo);
      if (!panelDetalle) return;

      const estaOculto = panelDetalle.hasAttribute("hidden");
      if (estaOculto) {
        panelDetalle.removeAttribute("hidden");
        boton.setAttribute("aria-expanded", "true");
        boton.textContent = "Ocultar guía ampliada";
      } else {
        panelDetalle.setAttribute("hidden", "");
        boton.setAttribute("aria-expanded", "false");
        boton.textContent = "Ver guía ampliada";
      }
    });
  });

  // =========================================================================
  // 6. EVALUACIÓN ALEATORIA (BANCO DE 12 PREGUNTAS -> ELIGE 4 AL AZAR)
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
      texto: "¿Qué herramienta del navegador permite guardar el modo oscuro incluso al recargar?",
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

  // Cargar 4 preguntas al azar al abrir la web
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