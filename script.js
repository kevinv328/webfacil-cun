// Esperar a que el DOM esté completamente cargado antes de asignar eventos
document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // FUNCIONALIDAD 1: Mostrar u ocultar información práctica en cada módulo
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
  // FUNCIONALIDAD 2: Validación y calificación dinámica del cuestionario
  // =========================================================================
  const formulario = document.getElementById("form-evaluacion");
  const panelResultado = document.getElementById("panel-resultado");
  const btnReiniciar = document.getElementById("btn-reiniciar");

  // Respuestas correctas esperadas
  const respuestasCorrectas = {
    pregunta1: "estructura",
    pregunta2: "for",
    pregunta3: "addEventListener"
  };

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombre = document.getElementById("nombre-estudiante").value.trim();
    const r1 = document.getElementById("pregunta-1").value;
    const r2 = document.getElementById("pregunta-2").value;
    const r3 = document.getElementById("pregunta-3").value;

    // Validar que los campos obligatorios estén diligenciados
    const errores = [];

    if (nombre.length < 3) {
      errores.push("Ingresa tu nombre completo (mínimo 3 caracteres).");
    }
    if (!r1) {
      errores.push("Selecciona una respuesta para la Pregunta 1.");
    }
    if (!r2) {
      errores.push("Selecciona una respuesta para la Pregunta 2.");
    }
    if (!r3) {
      errores.push("Selecciona una respuesta para la Pregunta 3.");
    }

    if (errores.length > 0) {
      mostrarMensajeError(errores);
      return;
    }

    // Calcular puntaje sobre 5.0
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

  // =========================================================================
  // FUNCIONALIDAD 3: Limpiar formulario y ocultar resultados previos
  // =========================================================================
  btnReiniciar.addEventListener("click", () => {
    formulario.reset();
    panelResultado.setAttribute("hidden", "");
    panelResultado.innerHTML = "";
    panelResultado.className = "panel-resultado";
  });

  // Funciones auxiliares para actualizar el DOM de forma limpia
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
