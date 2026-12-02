document.addEventListener("DOMContentLoaded", function () {
  const inputSalario = document.getElementById("salario") || document.getElementById("salario-bruto");
  const formSueldo = document.getElementById("form-sueldo");
  const mensajeError = document.getElementById("mensaje-error");

  const resBruto = document.getElementById("res-bruto");
  const resNeto = document.getElementById("res-neto");
  const resAfp = document.getElementById("res-afp");
  const resArs = document.getElementById("res-ars");
  const resDeducciones = document.getElementById("res-deducciones");
  const resPorcentaje = document.getElementById("res-porcentaje");

  const anualBruto = document.getElementById("anual-bruto");
  const anualNeto = document.getElementById("anual-neto");
  const anualAfp = document.getElementById("anual-afp");
  const anualSfs = document.getElementById("anual-sfs");
  const anualDeducciones = document.getElementById("anual-deducciones");
  const anualPorcentaje = document.getElementById("anual-porcentaje");

  if (!inputSalario || !formSueldo) {
    console.error("No se encontraron #salario/#salario-bruto o #form-sueldo en el DOM.");
    return;
  }

  const TASA_AFP = 0.0287;
  const TASA_ARS = 0.0304;
  const TASA_TOTAL = TASA_AFP + TASA_ARS;

  function formatearRD(monto) {
    return "RD$ " + Number(monto || 0).toLocaleString("es-DO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function formatearPorcentaje(porcentaje) {
    return Number(porcentaje || 0).toFixed(2) + "%";
  }

  function ponerTexto(elemento, texto) {
    if (elemento) {
      elemento.textContent = texto;
    }
  }

  function formatearDesdeDigitos(rawValue) {
    const digitos = String(rawValue || "").replace(/\D/g, "").replace(/^0+(?=\d)/, "");
    if (digitos === "") {
      return { texto: "", valor: NaN };
    }
    const valorNumerico = Number(digitos) / 100;
    const textoFormateado = valorNumerico.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return { texto: textoFormateado, valor: valorNumerico };
  }

  function formatearDesdeMontoPesos(montoPesos) {
    const num = Number(montoPesos);
    if (!Number.isFinite(num) || num < 0) {
      return { texto: "", valor: NaN };
    }
    const centavosEnteros = String(Math.round(num * 100));
    return formatearDesdeDigitos(centavosEnteros);
  }

  function resetearResultados() {
    const ceroMonto = formatearRD(0);
    const ceroPct = formatearPorcentaje(0);

    ponerTexto(mensajeError, "");

    ponerTexto(resBruto, ceroMonto);
    ponerTexto(resNeto, ceroMonto);
    ponerTexto(resAfp, ceroMonto);
    ponerTexto(resArs, ceroMonto);
    ponerTexto(resDeducciones, ceroMonto);
    ponerTexto(resPorcentaje, ceroPct);

    ponerTexto(anualBruto, ceroMonto);
    ponerTexto(anualNeto, ceroMonto);
    ponerTexto(anualAfp, ceroMonto);
    ponerTexto(anualSfs, ceroMonto);
    ponerTexto(anualDeducciones, ceroMonto);
    ponerTexto(anualPorcentaje, ceroPct);
  }

  function actualizarCalculo() {
    const formateado = formatearDesdeDigitos(inputSalario.value);
    inputSalario.value = formateado.texto;

    if (formateado.texto === "") {
      resetearResultados();
      return;
    }

    const bruto = formateado.valor;

    if (!Number.isFinite(bruto) || bruto < 0) {
      resetearResultados();
      ponerTexto(mensajeError, "Ingresa un monto válido mayor o igual a 0.");
      return;
    }

    ponerTexto(mensajeError, "");

    const afpMensual = bruto * TASA_AFP;
    const arsMensual = bruto * TASA_ARS;
    const deduccionesMensuales = afpMensual + arsMensual;
    const netoMensual = bruto - deduccionesMensuales;
    const porcentajeDescuento = bruto > 0 ? (deduccionesMensuales / bruto) * 100 : 0;

    const brutoAnual = bruto * 12;
    const netoAnual = netoMensual * 12;
    const afpAnual = afpMensual * 12;
    const sfsAnual = arsMensual * 12;
    const deduccionesAnuales = deduccionesMensuales * 12;
    const porcentajeAnual = brutoAnual > 0 ? (deduccionesAnuales / brutoAnual) * 100 : 0;

    ponerTexto(resBruto, formatearRD(bruto));
    ponerTexto(resNeto, formatearRD(netoMensual));
    ponerTexto(resAfp, formatearRD(afpMensual));
    ponerTexto(resArs, formatearRD(arsMensual));
    ponerTexto(resDeducciones, formatearRD(deduccionesMensuales));
    ponerTexto(resPorcentaje, formatearPorcentaje(porcentajeDescuento));

    ponerTexto(anualBruto, formatearRD(brutoAnual));
    ponerTexto(anualNeto, formatearRD(netoAnual));
    ponerTexto(anualAfp, formatearRD(afpAnual));
    ponerTexto(anualSfs, formatearRD(sfsAnual));
    ponerTexto(anualDeducciones, formatearRD(deduccionesAnuales));
    ponerTexto(anualPorcentaje, formatearPorcentaje(porcentajeAnual));
  }

  function cargarSalarioDesdeURL() {
    const parametros = new URLSearchParams(window.location.search);
    const salarioParam = parametros.get("salario");

    if (salarioParam === null) {
      resetearResultados();
      return;
    }

    const limpio = salarioParam.trim();
    const monto = Number(limpio);

    if (limpio !== "" && Number.isFinite(monto) && monto >= 0) {
      const formateado = formatearDesdeMontoPesos(monto);
      inputSalario.value = formateado.texto;
      actualizarCalculo();
    } else {
      resetearResultados();
    }
  }

  inputSalario.addEventListener("input", actualizarCalculo);
  inputSalario.addEventListener("change", actualizarCalculo);

  formSueldo.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const texto = inputSalario.value.trim();

    if (texto === "") {
      resetearResultados();
      ponerTexto(mensajeError, "Ingresa un salario bruto mensual antes de calcular.");
      inputSalario.focus();
      return;
    }

    actualizarCalculo();
  });

  cargarSalarioDesdeURL();
});