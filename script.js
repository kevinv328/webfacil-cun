document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. MODO OSCURO / CLARO CON MEMORIA (localStorage)
  // =========================================================================
  const btnTema = document.getElementById("btn-tema");
  if (btnTema) {
    const temaGuardado = localStorage.getItem("webfacil-tema");
    if (temaGuardado === "oscuro") {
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

    if (barraProgreso) {
      barraProgreso.style.width = `${porcentaje}%`;
    }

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
        if (filtro === "todos" || categoria === filtro) {
          tarjeta.style.display = "block";
        } else {
          tarjeta.style.display = "none";
        }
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
  // 5. MOSTRAR U OCULTAR CLAVE PRÁCTICA EN CADA MÓDULO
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
        boton.textContent = "Ocultar clave práctica";
      } else {
        panelDetalle.setAttribute("hidden", "");
        boton.setAttribute("aria-expanded", "false");
        boton.textContent = "Ver clave práctica";
      }
    });
  });

  // =========================================================================
  // 6. VALIDACIÓN Y CALIFICACIÓN DINÁMICA DEL CUESTIONARIO
  // =========================================================================
  const formulario = document.getElementById("form-evaluacion");
  const panelResultado = document.getElementById("panel-resultado");
  const btnReiniciar = document.getElementById("btn-reiniciar");

  const respuestasCorrectas = {
    pregunta1: "estructura",
    pregunta2: "for",
    pregunta3: "addEventListener"
  };

  if (formulario && panelResultado) {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nombre = document.getElementById("nombre-estudiante").value.trim();
      const r1 = document.getElementById("pregunta-1").value;
      const r2 = document.getElementById("pregunta-2").value;
      const r3 = document.getElementById("pregunta-3").value;

      const errores = [];
      if (nombre.length < 3) errores.push("Ingresa tu nombre completo (mínimo 3 caracteres).");
      if (!r1) errores.push("Selecciona una respuesta para la Pregunta 1.");
      if (!r2) errores.push("Selecciona una respuesta para la Pregunta 2.");
      if (!r3) errores.push("Selecciona una respuesta para la Pregunta 3.");

      if (errores.length > 0) {
        mostrarMensajeError(errores);
        return;
      }

      let aciertos = 0;
      const retroalimentacion = [];

      if (r1 === respuestasCorrectas.pregunta1) {
        aciertos++;
        retroalimentacion.push("Pregunta 1: Correcta. HTML5 define la estructura semántica del contenido.");
      } else {
        retroalimentacion.push("Pregunta 1: Incorrecta. La función principal de HTML5 es estructurar el contenido.");
      }

      if (r2 === respuestasCorrectas.pregunta2) {
        aciertos++;
        retroalimentacion.push("Pregunta 2: Correcta. El atributo 'for' vincula <label> con el 'id' del campo.");
      } else {
        retroalimentacion.push("Pregunta 2: Incorrecta. El atributo correcto es 'for'.");
      }

      if (r3 === respuestasCorrectas.pregunta3) {
        aciertos++;
        retroalimentacion.push("Pregunta 3: Correcta. addEventListener() permite gestionar eventos en el DOM.");
      } else {
        retroalimentacion.push("Pregunta 3: Incorrecta. El método adecuado es addEventListener().");
      }

      const notaFinal = ((aciertos / 3) * 5).toFixed(1);
      mostrarResultadoFinal(nombre, aciertos, notaFinal, retroalimentacion);
    });

    if (btnReiniciar) {
      btnReiniciar.addEventListener("click", () => {
        formulario.reset();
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

  function mostrarResultadoFinal(nombre, aciertos, notaFinal, detalles) {
    panelResultado.className = "panel-resultado exito";
    panelResultado.removeAttribute("hidden");
    const items = detalles.map((linea) => `<li>${linea}</li>`).join("");
    panelResultado.innerHTML = `
      <strong>Resultado de ${nombre}: ${aciertos} de 3 aciertos (Nota: ${notaFinal} / 5.0)</strong>
      <ul>${items}</ul>
    `;
  }
});