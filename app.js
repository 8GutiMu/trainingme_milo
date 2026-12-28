if (!localStorage.getItem("historialReiniciado20261228")) {
  localStorage.removeItem("miHistorial");
  localStorage.setItem("historialReiniciado20261228", "1");
}
let ejercicios = [];
let rutinaActual = "";
let actual = 0;
let serieActual = 1;
let segundos = 0;
let intervalo = null;
const registro = [];
let ultimasReps = null;
let ultimoPeso = null;
let inicioSerie = null;
let enPausa = false;
let tiempoPausado = 0;
let inicioPausa = null;
let inicioDescansoReal = null;
let descansosReales = [];

const nombre = document.getElementById("nombre");
const datos = document.getElementById("datos");
const tiempo = document.getElementById("tiempo");
const btnIniciar = document.getElementById("btnIniciar");
const btnTermine = document.getElementById("btnTermine");
const btnAgregar = document.getElementById("btnAgregar");
const btnOcupado = document.getElementById("btnOcupado");
const btnDescanso = { style: {} };
const btnIniciarRutina = document.getElementById("btnIniciarRutina");
const btnCrearRutina = document.getElementById("btnCrearRutina");
const btnCargarRutina = document.getElementById("btnCargarRutina");
const btnVolver = document.getElementById("btnVolver");
const btnPausa = document.getElementById("btnPausa");
const btnTerminarEntrenamiento = document.getElementById("btnTerminarEntrenamiento");
const btnSaltar = document.getElementById("btnSaltar");
const pantallaRutinas = document.getElementById("pantallaRutinas");
const pantallaAgregar = document.getElementById("pantallaAgregar");
const pantallaEntrenar = document.getElementById("pantallaEntrenar");
const pantallaResumen = document.getElementById("pantallaResumen");
const tituloRutina = document.getElementById("tituloRutina");
const listaRutina = document.getElementById("listaRutina");
const listaResumen = document.getElementById("listaResumen");
const btnVolverResumen = document.getElementById("btnVolverResumen");
const inTipo = document.getElementById("inTipo");
const camposSeries = document.getElementById("camposSeries");
const camposTiempo = document.getElementById("camposTiempo");
const inRutina = document.getElementById("inRutina");
const selRutina = document.getElementById("selRutina");
const inDescansoMarcado = document.getElementById("inDescansoMarcado");
const inDescansoSegundos = document.getElementById("inDescansoSegundos");
const inRepsDistintas = document.getElementById("inRepsDistintas");
const seriesDistintasBuilder = document.getElementById("seriesDistintasBuilder");
const inSerieNombre = document.getElementById("inSerieNombre");
const inSerieTiempo = document.getElementById("inSerieTiempo");
const inSerieDescanso = document.getElementById("inSerieDescanso");
const btnAgregarSerieDistinta = document.getElementById("btnAgregarSerieDistinta");
const listaSeriesDistintas = document.getElementById("listaSeriesDistintas");
let seriesDistintasTemp = [];
function pintarSeriesDistintasTemp() {
  listaSeriesDistintas.innerHTML = seriesDistintasTemp.map(function (x, i) {
    return "<div class='datosEjercicio'>" + (i+1) + ". " + x.nombre + " · " + x.tiempo + " seg · descanso " + x.descanso + " seg</div>";
  }).join("");
}
btnAgregarSerieDistinta.addEventListener("click", function () {
  const nombreSerie = inSerieNombre.value.trim();
  if (!nombreSerie) return;
  seriesDistintasTemp.push({
    nombre: nombreSerie,
    tiempo: Math.max(1, Number(inSerieTiempo.value) || 120),
    descanso: Math.max(1, Number(inSerieDescanso.value) || 30)
  });
  inSerieNombre.value = "";
  pintarSeriesDistintasTemp();
});
inRepsDistintas.addEventListener("change", function () {
  seriesDistintasBuilder.style.display = inRepsDistintas.checked ? "block" : "none";
  camposSeries.style.display = inRepsDistintas.checked ? "none" : "block";
  labelDescansoMarcado.style.display = inRepsDistintas.checked ? "none" : "flex";
  inDescansoSegundos.style.display = inRepsDistintas.checked ? "none" : (inDescansoMarcado.checked ? "block" : "none");
});

function rutinasPrecargadas() {
  const movilidad = { nombre: "Movilidad suave", tipo: "tiempo", datos: "5 min", segundos: 300 };
  const sesionA = [
    { nombre: "Bici suave", tipo: "tiempo", datos: "5 min", segundos: 300 },
    { nombre: "Rehab de tobillo", tipo: "tiempo", datos: "3 min", segundos: 180 },
    { nombre: "Extensión de cuádriceps", tipo: "series", series: 2, reps: 10, peso: 22.5, datos: "2 series × 10 reps · 22.5", segundos: 130 },
    { nombre: "Press de pecho", tipo: "series", series: 3, reps: 10, peso: 30, datos: "3 series × 10 reps · 30", segundos: 130 },
    { nombre: "Pullover en máquina", tipo: "series", series: 3, reps: 10, peso: 30, datos: "3 series × 10 reps · 30", segundos: 130 },
    { nombre: "Plancha", tipo: "series", series: 3, reps: 40, peso: 0, sinPeso: true, datos: "3 series × 40 seg", segundos: 130 },
    { nombre: "Curl en polea (opcional)", tipo: "series", series: 2, reps: 10, peso: 7.5, datos: "2 series × 10 reps · 7.5", segundos: 130 },
    { nombre: "Tríceps en polea (opcional)", tipo: "series", series: 2, reps: 10, peso: 17.5, datos: "2 series × 10 reps · 17.5", segundos: 130 },
    movilidad
  ];
  const sesionB = [
    { nombre: "Bici suave", tipo: "tiempo", datos: "5 min", segundos: 300 },
    { nombre: "Rehab de tobillo", tipo: "tiempo", datos: "3 min", segundos: 180 },
    { nombre: "Salto a cajón", tipo: "series", series: 3, reps: 5, peso: 0, sinPeso: true, datos: "3 series × 5 reps · sin peso", segundos: 130 },
    { nombre: "Salto vertical", tipo: "series", series: 3, reps: 5, peso: 0, sinPeso: true, datos: "3 series × 5 reps · sin peso", segundos: 130 },
    { nombre: "Patada de glúteo en polea", tipo: "series", series: 3, reps: 12, peso: 7.5, datos: "3 series por pierna · 7.5", segundos: 130 },
    { nombre: "Press de hombro", tipo: "series", series: 3, reps: 8, peso: 30, datos: "3 series × 8 reps · 30", segundos: 130 },
    { nombre: "Jalón al pecho", tipo: "series", series: 3, reps: 8, peso: 35, datos: "3 series × 8 reps · 35", segundos: 130 },
    { nombre: "Extensión de cuádriceps", tipo: "series", series: 2, reps: 10, peso: 22.5, datos: "2 series × 10 reps · 22.5", segundos: 130 },
    { nombre: "Curl femoral sentado", tipo: "series", series: 2, reps: 10, peso: 30, datos: "2 series × 10 reps · 30", segundos: 130 },
    { nombre: "Bicho muerto", tipo: "series", series: 3, reps: 8, peso: 0, sinPeso: true, datos: "3 series × 8 reps por lado · sin peso", segundos: 130 },
    { nombre: "Talones en escalón", tipo: "series", series: 2, reps: 12, peso: 0, sinPeso: true, datos: "2 series × 12 reps · sin peso", segundos: 130 },
    movilidad
  ];
  const box = [
    { nombre: "Bici suave", tipo: "tiempo", datos: "5 min", segundos: 300 },
    { nombre: "Rehab de tobillo", tipo: "tiempo", datos: "3 min", segundos: 180 },
    { nombre: "Ponte los guantes", tipo: "tiempo", datos: "10 seg", segundos: 10 },
    { nombre: "Box", tipo: "series", series: 5, reps: 1, peso: 0, sinPeso: true, datos: "5 rounds · costalito · sin peso", segundos: 120, descansoMarcado: true, descansoSegundos: 30, detalleSeries: ["Costalito 1: 1-2 fuerte", "Costalito 2: 1-2-gancho", "Costalito 3: recto-gancho-recto + cabeceo", "Costalito 4: combinación libre fuerte", "Costalito 5: 1-2-gancho-recto + cabeceo"] },
    movilidad
  ];
  const bMasBox = sesionB.slice(0, 4).concat([
    { nombre: "Ponte los guantes", tipo: "tiempo", datos: "10 seg", segundos: 10 },
    box[3]
  ], sesionB.slice(4));
  return {
    "Sesión A — sábado": sesionA,
    "Sesión B — miércoles": sesionB,
    "Día leve": [
      { nombre: "Bici suave", tipo: "tiempo", datos: "5 min", segundos: 300 },
      { nombre: "Caminadora tranquila", tipo: "tiempo", datos: "20 min", segundos: 1200 },
      { nombre: "Bicho muerto", tipo: "series", series: 3, reps: 8, peso: 0, sinPeso: true, datos: "3 series × 8 reps por lado · sin peso", segundos: 130 },
      { nombre: "Plancha", tipo: "tiempo", datos: "1 min", segundos: 60 },
      movilidad,
      { nombre: "Aparatito de las 3 bolitas", tipo: "tiempo", datos: "3 min", segundos: 180 }
    ],
    "Box - Costalito": box,
    "Movilidad suave": [
      { nombre: "Círculos de tobillo", tipo: "tiempo", datos: "1 min", segundos: 60 },
      { nombre: "Círculos de cadera", tipo: "tiempo", datos: "1 min", segundos: 60 },
      { nombre: "Gato-vaca", tipo: "tiempo", datos: "1 min", segundos: 60 },
      { nombre: "Estirar pantorrillas", tipo: "tiempo", datos: "1 min", segundos: 60 },
      { nombre: "Abrir pecho y hombros", tipo: "tiempo", datos: "1 min", segundos: 60 },
      { nombre: "Respirar lento", tipo: "tiempo", datos: "1 min", segundos: 60 }
    ],
    "Laterales suaves — casa": [
      { nombre: "Equilibrio en un pie", tipo: "series", series: 2, reps: 30, peso: 0, sinPeso: true, datos: "2 series × 30 seg por lado · sin peso", segundos: 130 },
      { nombre: "Desplante lateral lento", tipo: "series", series: 2, reps: 6, peso: 0, sinPeso: true, datos: "2 series × 6 reps por lado · sin peso", segundos: 130 },
      { nombre: "Triangulito: aguante", tipo: "series", series: 2, reps: 20, peso: 0, sinPeso: true, datos: "2 series × 20 seg por lado · sin peso", segundos: 130 },
      movilidad
    ]
  };
}

function normalizarSinPeso(rutinas) {
  Object.values(rutinas).forEach(function (lista) {
    lista.forEach(function (ej) {
      const n = (ej.nombre || "").toLowerCase();
      if ((n.includes("salto") || n.includes("bicho") || n === "box") && (ej.peso === 1 || ej.peso === 0)) {
        ej.sinPeso = true;
        ej.peso = 0;
      }
    });
  });
  return rutinas;
}
function todasLasRutinas() {
  let rutinas = JSON.parse(localStorage.getItem("misRutinas"));
  const precargadas = rutinasPrecargadas();
  if (!rutinas) {
    rutinas = precargadas;
  } else {
    delete rutinas["Día fuerte"];
    delete rutinas["5 ene · B + Box"];
    Object.keys(precargadas).forEach(function (nombreRutina) {
      if (!rutinas[nombreRutina]) rutinas[nombreRutina] = precargadas[nombreRutina];
      if (!rutinas[nombreRutina].some(function (e) { return e.nombre.toLowerCase().includes("movilidad"); })) {
        rutinas[nombreRutina].push({ nombre: "Movilidad suave", tipo: "tiempo", datos: "5 min", segundos: 300 });
      }
    });
    if (rutinas["Box - Costalito"] && !rutinas["Box - Costalito"].some(function (e) { return e.nombre === "Box"; })) {
      rutinas["Box - Costalito"] = precargadas["Box - Costalito"];
    }
  }
  rutinas = normalizarSinPeso(rutinas);
  localStorage.setItem("misRutinas", JSON.stringify(rutinas));
  return rutinas;
}

function guardarRutina() {
  if (!rutinaActual) return;
  const rutinas = todasLasRutinas();
  rutinas[rutinaActual] = ejercicios;
  localStorage.setItem("misRutinas", JSON.stringify(rutinas));
  pintarSelectorRutinas();
}

function pintarSelectorRutinas() {
  const rutinas = todasLasRutinas();
  selRutina.innerHTML = "";
  Object.keys(rutinas).forEach(function (nombreRutina) {
    const opcion = document.createElement("option");
    opcion.value = nombreRutina;
    opcion.textContent = nombreRutina;
    selRutina.appendChild(opcion);
  });
}

function abrirRutina(nombreRutina) {
  const rutinas = todasLasRutinas();
  rutinaActual = nombreRutina;
  ejercicios = rutinas[nombreRutina] || [];
  actual = 0;
  serieActual = 1;
  ultimasReps = null;
  ultimoPeso = null;
  tituloRutina.textContent = nombreRutina;
  pantallaRutinas.style.display = "none";
  pantallaEntrenar.style.display = "none";
  pantallaResumen.style.display = "none";
  pantallaAgregar.style.display = "block";
  pintarRutina();
  cargarEjercicio();
}

btnCrearRutina.addEventListener("click", function () {
  const nombreRutina = inRutina.value.trim();
  if (!nombreRutina) return;
  const rutinas = todasLasRutinas();
  if (!rutinas[nombreRutina]) {
    rutinas[nombreRutina] = [];
    localStorage.setItem("misRutinas", JSON.stringify(rutinas));
  }
  pintarSelectorRutinas();
  abrirRutina(nombreRutina);
});

btnCargarRutina.addEventListener("click", function () {
  if (!selRutina.value) return;
  abrirRutina(selRutina.value);
});

btnVolver.addEventListener("click", function () {
  pantallaAgregar.style.display = "none";
  pantallaEntrenar.style.display = "none";
  pantallaResumen.style.display = "none";
  pantallaRutinas.style.display = "block";
  pintarSelectorRutinas();
});

function mostrar() {
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  tiempo.textContent = min + ":" + String(seg).padStart(2, "0");
}

function cargarEjercicio() {
  if (ejercicios.length === 0) {
    nombre.textContent = "Agrega tu primer ejercicio";
    datos.textContent = "";
    tiempo.textContent = "0:00";
    return;
  }
  const ej = ejercicios[actual];
  nombre.textContent = ej.nombre;
  inicioSerie = null;
  enPausa = false;
  tiempoPausado = 0;
  btnPausa.innerHTML = "<span class='iconoPausa'>||</span>&nbsp; Pausa";
  if (ej.tipo === "series") {
    const repsMostrar = ultimasReps !== null ? ultimasReps : ej.reps;
    const pesoMostrar = ultimoPeso !== null ? ultimoPeso : ej.peso;
    const detalleObj = ej.detalleSeries && ej.detalleSeries[serieActual - 1];
    const detalle = detalleObj ? (typeof detalleObj === "string" ? detalleObj : detalleObj.nombre) : "";
    let progreso = "<div class='progresoSeries'>";
    for (let i = 1; i <= ej.series; i++) {
      progreso += "<div class='pasoSerie" + (i === serieActual ? " activo" : "") + "'><div class='circuloSerie'>" + i + "</div><div>Serie " + i + "</div></div>";
    }
    progreso += "</div>";
    const pesoTexto = ej.sinPeso || pesoMostrar === 0 ? "—" : pesoMostrar + "<span class='unidadPeso'> kg</span>";
    const pesoEtiqueta = ej.sinPeso || pesoMostrar === 0 ? "sin peso" : "peso";
    datos.innerHTML =
      progreso +
      (detalle ? "<div class='detalleSerie'>" + detalle + "</div>" : "") +
      "<div class='objetivoSerie'><div class='objetivoPill'>Objetivo de la serie</div>" +
      "<div class='datosGrandes'>" +
        "<div class='datoGrande'><div class='datoNumero'>" + repsMostrar + "</div><div class='datoEtiqueta'>repeticiones</div></div>" +
        "<div class='datoGrande'><div class='datoNumero'>" + pesoTexto + "</div><div class='datoEtiqueta'>" + pesoEtiqueta + "</div></div>" +
      "</div></div>";
    if (ej.detalleSeries) {
      const detT = ej.detalleSeries && ej.detalleSeries[serieActual - 1]; segundos = detT && typeof detT === "object" ? detT.tiempo : (ej.segundos || 120);
      mostrar();
    } else {
      tiempo.textContent = "";
    }
    btnIniciar.innerHTML = "›&nbsp; Iniciar serie";
    btnIniciar.style.display = "block";
    btnTermine.textContent = "Avísame cuando termines";
    btnTermine.style.display = "none";
  } else {
    datos.innerHTML = "<div class='objetivoSerie'><div class='objetivoPill'>Objetivo</div><div class='objetivoTiempo'>" + ej.datos + "</div></div>";
    segundos = ej.segundos;
    mostrar();
    btnIniciar.innerHTML = "›&nbsp; Iniciar";
    btnIniciar.style.display = "block";
    btnTermine.textContent = "Terminé";
    btnTermine.style.display = "none";
  }
}

function pintarRutina() {
  listaRutina.innerHTML = "";
  ejercicios.forEach(function (ej, i) {
    const renglon = document.createElement("div");
    const texto = document.createElement("div");
    texto.innerHTML =
      "<div class='nombreEjercicio'>" + ej.nombre + "</div>" +
      "<div class='datosEjercicio'>◷ " + ej.datos + "</div>";
    const botones = document.createElement("div");
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "✎";
    btnEditar.className = "icono";
    btnEditar.onclick = function () {
      abrirEditar(i);
    };
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "🗑";
    btnEliminar.className = "icono";
    btnEliminar.onclick = function () {
      ejercicios.splice(i, 1);
      if (actual >= ejercicios.length) actual = 0;
      guardarRutina();
      pintarRutina();
      cargarEjercicio();
    };
    botones.appendChild(btnEditar);
    botones.appendChild(btnEliminar);
    renglon.appendChild(texto);
    renglon.appendChild(botones);
    listaRutina.appendChild(renglon);
  });
}

const labelRepsDistintas = document.getElementById("labelRepsDistintas");
const labelDescansoMarcado = document.getElementById("labelDescansoMarcado");
inTipo.addEventListener("change", function () {
  if (inTipo.value === "tiempo") {
    camposSeries.style.display = "none";
    camposTiempo.style.display = "block";
    labelRepsDistintas.style.display = "none";
    seriesDistintasBuilder.style.display = "none";
    labelDescansoMarcado.style.display = "none";
    inDescansoSegundos.style.display = "none";
  } else {
    camposSeries.style.display = "block";
    camposTiempo.style.display = "none";
    labelRepsDistintas.style.display = "flex";
    seriesDistintasBuilder.style.display = inRepsDistintas.checked ? "block" : "none";
    labelDescansoMarcado.style.display = "flex";
    inDescansoSegundos.style.display = inDescansoMarcado.checked ? "block" : "none";
  }
});

const inSinPeso = document.getElementById("inSinPeso");
const inPeso = document.getElementById("inPeso");
inSinPeso.addEventListener("change", function () {
  inPeso.style.display = inSinPeso.checked ? "none" : "block";
});
inDescansoMarcado.addEventListener("change", function () {
  inDescansoSegundos.style.display = inDescansoMarcado.checked ? "block" : "none";
});

btnAgregar.addEventListener("click", function () {
  const nombreEj = document.getElementById("inNombre").value;
  if (!nombreEj) return;
  if (inTipo.value === "tiempo") {
    const minutos = Math.max(1, Number(document.getElementById("inMinutos").value) || 5);
    ejercicios.push({ nombre: nombreEj, tipo: "tiempo", datos: minutos + " min", segundos: minutos * 60, descansoMarcado: inDescansoMarcado.checked, descansoSegundos: Math.max(1, Number(inDescansoSegundos.value) || 30) });
  } else {
    const series = Math.max(1, Number(document.getElementById("inSeries").value) || 1);
    const reps = Math.max(1, Number(document.getElementById("inReps").value) || 1);
    const peso = inSinPeso.checked ? 0 : Math.max(1, Number(document.getElementById("inPeso").value) || 1);
    const detalleSeries = inRepsDistintas.checked && seriesDistintasTemp.length ? seriesDistintasTemp.slice() : null;
    ejercicios.push({ nombre: nombreEj, tipo: "series", series: detalleSeries ? detalleSeries.length : series, reps: reps, peso: peso, sinPeso: inSinPeso.checked, datos: (detalleSeries ? detalleSeries.length : series) + " series × " + reps + " reps" + (inSinPeso.checked ? " · sin peso" : " · " + peso), segundos: detalleSeries ? detalleSeries[0].tiempo : 120, descansoMarcado: inDescansoMarcado.checked, descansoSegundos: Math.max(1, Number(inDescansoSegundos.value) || 30), detalleSeries: detalleSeries });
    seriesDistintasTemp = [];
    pintarSeriesDistintasTemp();
  }
  guardarRutina();
  pintarRutina();
  cargarEjercicio();
});

btnIniciarRutina.addEventListener("click", function () {
  if (ejercicios.length === 0) return;
  actual = 0;
  serieActual = 1;
  ultimasReps = null;
  ultimoPeso = null;
  registro.length = 0;
  pantallaAgregar.style.display = "none";
  pantallaEntrenar.style.display = "block";
  cargarEjercicio();
});

function hablar(texto) {
  const voz = new SpeechSynthesisUtterance(texto);
  voz.lang = "es-MX";
  voz.volume = 1;
  voz.rate = 1.3;
  speechSynthesis.speak(voz);
}

btnIniciar.addEventListener("click", function () {
  if (ejercicios.length === 0) return;
  const ej = ejercicios[actual];
  if (ej.tipo === "series") {
    btnIniciar.style.display = "none";
    btnTermine.style.display = "block";
    if (ej.detalleSeries && !intervalo) {
      const detI = ej.detalleSeries[serieActual - 1];
      segundos = detI && typeof detI === "object" ? detI.tiempo : (ej.segundos || 120);
      mostrar();
      intervalo = setInterval(function () {
        segundos--;
        mostrar();
        if (segundos === 10) hablar("Diez segundos, venga, con todo, ya vas a terminar");
        if (segundos <= 0) {
          clearInterval(intervalo);
          intervalo = null;
          tiempo.textContent = "¡Listo!";
          hablar("Listo, Brenda");
          setTimeout(function () { btnTermine.click(); }, 800);
        }
      }, 1000);
    }
    if (!inicioSerie) {
      if (inicioDescansoReal) {
        const descansoSeg = Math.round((Date.now() - inicioDescansoReal) / 1000);
        descansosReales.push(descansoSeg);
        registro.push({ ejercicio: "Descanso", serie: "-", reps: "-", peso: "-", duracion: Math.floor(descansoSeg/60) + ":" + String(descansoSeg%60).padStart(2,"0") });
        inicioDescansoReal = null;
      }
      inicioSerie = Date.now();
      btnIniciar.textContent = "Serie en curso...";
    }
    return;
  }
  if (intervalo) return;
  btnIniciar.style.display = "none";
  btnTermine.style.display = "block";
  if (inicioDescansoReal) {
    const descansoSeg = Math.round((Date.now() - inicioDescansoReal) / 1000);
    descansosReales.push(descansoSeg);
    registro.push({ ejercicio: "Descanso", serie: "-", reps: "-", peso: "-", duracion: Math.floor(descansoSeg/60) + ":" + String(descansoSeg%60).padStart(2,"0") });
    inicioDescansoReal = null;
  }
  intervalo = setInterval(function () {
    segundos--;
    mostrar();
    if (segundos === 10) hablar("Diez segundos, venga, con todo, ya vas a terminar");
    if (segundos <= 0) {
      clearInterval(intervalo);
      intervalo = null;
      tiempo.textContent = "¡Listo!";
      hablar("Listo, Brenda");
      if (ej.descansoMarcado || ej.nombre.toLowerCase().includes("guantes")) {
        setTimeout(function () { btnTermine.click(); }, 800);
      }
    }
  }, 1000);
});

btnPausa.addEventListener("click", function () {
  if (enPausa) {
    enPausa = false;
    btnPausa.innerHTML = "<span class='iconoPausa'>||</span>&nbsp; Pausa";
    if (inicioPausa) {
      tiempoPausado += Date.now() - inicioPausa;
      inicioPausa = null;
    }
    const ej = ejercicios[actual];
    if (ej && ej.tipo === "tiempo" && segundos > 0) {
      intervalo = setInterval(function () {
        segundos--;
        mostrar();
        if (segundos === 10) hablar("Diez segundos, venga, con todo, ya vas a terminar");
        if (segundos <= 0) {
          clearInterval(intervalo);
          intervalo = null;
          tiempo.textContent = "¡Listo!";
          hablar("Listo, Brenda");
        }
      }, 1000);
    }
  } else {
    enPausa = true;
    btnPausa.innerHTML = "›&nbsp; Seguir rutina";
    inicioPausa = Date.now();
    clearInterval(intervalo);
    intervalo = null;
  }
});

function guardarHistorial() {
  const historial = JSON.parse(localStorage.getItem("miHistorial")) || [];
  const ahora = new Date();
  historial.push({
    rutina: rutinaActual,
    fecha: ahora.toLocaleDateString("es-MX"),
    hora: ahora.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }),
    registro: registro.slice()
  });
  localStorage.setItem("miHistorial", JSON.stringify(historial));
}

function mostrarResumen() {
  pantallaEntrenar.style.display = "none";
  pantallaResumen.style.display = "block";
  const ahora = new Date();
  const descansos = registro.filter(function (r) { return r.ejercicio === "Descanso"; }).length;
  const ejerciciosHechos = new Set(registro.filter(function (r) { return r.ejercicio !== "Descanso"; }).map(function (r) { return r.ejercicio; })).size;
  let html =
    "<div class='fechaResumen'>" + ahora.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }) +
    " · " + ahora.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }) + "</div>" +
    "<div class='resumenStats'>" +
      "<div><div class='resumenNumero'>" + ejerciciosHechos + "</div><div class='resumenEtiqueta'>Ejercicios</div></div>" +
      "<div><div class='resumenNumero'>" + descansos + "</div><div class='resumenEtiqueta'>Descansos</div></div>" +
      "<div><div class='resumenNumero'>" + registro.length + "</div><div class='resumenEtiqueta'>Registros</div></div>" +
    "</div>";
  let paso = 1;
  let i = 0;
  while (i < registro.length) {
    const r = registro[i];
    const numero = String(paso).padStart(2, "0");
    if (r.ejercicio === "Descanso") {
      html += "<div class='pasoResumen'><div class='numeroPaso'>" + numero + "</div>" +
        "<div class='tarjetaPaso'><div class='filaPaso'><div>Descanso entre ejercicios</div><div><strong>" + r.duracion + "</strong> ◷</div></div></div></div>";
      i++; paso++;
    } else if (r.serie !== "-") {
      const nombreEj = r.ejercicio;
      let seriesHtml = "";
      let totalReps = 0;
      let conteo = 0;
      while (i < registro.length && registro[i].ejercicio === nombreEj && registro[i].serie !== "-") {
        const sr = registro[i];
        seriesHtml += "<div class='serieResumen'><span class='chipSerie'>Serie " + sr.serie + "</span><span>" + sr.reps + " reps · " + sr.peso + " · " + sr.duracion + "</span></div>";
        totalReps += Number(sr.reps) || 0;
        conteo++;
        i++;
      }
      html += "<div class='pasoResumen'><div class='numeroPaso'>" + numero + "</div>" +
        "<div class='tarjetaPaso'><div class='nombreEjercicio'>" + nombreEj + "</div>" +
        "<div class='datosEjercicio'>" + conteo + " series</div>" + seriesHtml +
        "<div class='datosEjercicio' style='margin-top:12px'>Resultado: " + totalReps + " reps en total</div></div></div>";
      paso++;
    } else {
      const etiqueta = r.duracion === "No hecho hoy" ? "No hecho hoy" : "✓ " + r.duracion;
      html += "<div class='pasoResumen'><div class='numeroPaso'>" + numero + "</div>" +
        "<div class='tarjetaPaso'><div class='filaPaso'><div><div class='nombreEjercicio'>" + r.ejercicio + "</div></div>" +
        "<div class='chipTiempo'>" + etiqueta + "</div></div></div></div>";
      i++; paso++;
    }
  }
  if (registro.length === 0) html += "<div class='datosEjercicio'>Sin registros hoy.</div>";
  listaResumen.innerHTML = html;
  listaResumen.style.background = "transparent";
  listaResumen.style.padding = "0";
}

btnVolverResumen.addEventListener("click", function () {
  pantallaResumen.style.display = "none";
  pantallaRutinas.style.display = "block";
  pintarSelectorRutinas();
});

btnTerminarEntrenamiento.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;
  guardarHistorial();
  mostrarResumen();
});

btnTermine.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;
  const ej = ejercicios[actual];
  if (!ej) return;
  if (ej.tipo === "tiempo") {
    registro.push({ ejercicio: ej.nombre, serie: "-", reps: ej.datos, peso: "-", duracion: ej.datos });
  }
  if (ej.tipo === "series") {
    let duracionSegundos = 0;
    if (inicioSerie) {
      duracionSegundos = Math.round((Date.now() - inicioSerie - tiempoPausado) / 1000);
    }
    const min = Math.floor(duracionSegundos / 60);
    const seg = duracionSegundos % 60;
    const duracion = min + ":" + String(seg).padStart(2, "0");
    const repsEsperadas = ultimasReps !== null ? ultimasReps : ej.reps;
    const pesoEsperado = ultimoPeso !== null ? ultimoPeso : ej.peso;
    if (ej.detalleSeries) {
      ultimasReps = repsEsperadas;
      ultimoPeso = pesoEsperado;
      const detalleObj2 = ej.detalleSeries[serieActual - 1]; registro.push({ ejercicio: ej.nombre + " · " + (typeof detalleObj2 === "string" ? detalleObj2 : detalleObj2.nombre), serie: serieActual, reps: "-", peso: "-", duracion: duracion });
      if (serieActual < ej.series) {
        serieActual++;
        inicioDescansoReal = Date.now();
        cargarEjercicio();
        const detD = ej.detalleSeries[serieActual - 2]; iniciarDescansoMarcado(detD && typeof detD === "object" ? detD.descanso : (ej.descansoSegundos || 30));
        return;
      }
      serieActual = 1;
      ultimasReps = null;
      ultimoPeso = null;
      actual++;
      if (actual < ejercicios.length) {
        inicioDescansoReal = Date.now();
        cargarEjercicio();
      } else {
        guardarHistorial();
        mostrarResumen();
      }
      return;
    }
    abrirModalSerie(ej, repsEsperadas, pesoEsperado, duracion);
    return;
    registro.push({ ejercicio: ej.nombre, serie: serieActual, reps: ultimasReps, peso: ultimoPeso, duracion: duracion });
    if (serieActual < ej.series) {
      serieActual++;
      inicioDescansoReal = Date.now();
      cargarEjercicio();
      if (ej.descansoMarcado) iniciarDescansoMarcado(ej.descansoSegundos || 30);
      else btnDescanso.style.display = "block";
      return;
    }
  }
  serieActual = 1;
  ultimasReps = null;
  ultimoPeso = null;
  actual++;
  if (actual < ejercicios.length) {
    inicioDescansoReal = Date.now();
    cargarEjercicio();
    if (ej.tipo === "tiempo" && ej.descansoMarcado) iniciarDescansoMarcado(ej.descansoSegundos || 30);
    else if (ej.nombre.toLowerCase().includes("guantes")) {
      btnDescanso.style.display = "none";
      setTimeout(function () { btnIniciar.click(); }, 800);
    }
    else btnDescanso.style.display = "block";
  } else {
    btnDescanso.style.display = "none";
    guardarHistorial();
    mostrarResumen();
  }
});

function iniciarDescansoMarcado(segundosDescanso) {
  btnDescanso.style.display = "none";
  segundos = segundosDescanso;
  mostrar();
  btnIniciar.textContent = "Descanso marcado...";
  hablar("Descanso de " + segundosDescanso + " segundos");
  intervalo = setInterval(function () {
    segundos--;
    mostrar();
    if (segundos === 10) hablar("Diez segundos, prepárate");
    if (segundos <= 0) {
      clearInterval(intervalo);
      intervalo = null;
      tiempo.textContent = "¡A darle!";
      hablar("Listo, Brenda, a darle");
      cargarEjercicio();
      setTimeout(function () { btnIniciar.click(); }, 800);
    }
  }, 1000);
}


btnOcupado.addEventListener("click", function () {
  if (ejercicios.length <= 1) return;
  clearInterval(intervalo);
  intervalo = null;
  const ejercicioOcupado = ejercicios.splice(actual, 1)[0];
  ejercicios.push(ejercicioOcupado);
  if (actual >= ejercicios.length) actual = 0;
  serieActual = 1;
  ultimasReps = null;
  ultimoPeso = null;
  guardarRutina();
  pintarRutina();
  cargarEjercicio();
});

btnSaltar.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;
  const ej = ejercicios[actual];
  if (!ej) return;
  registro.push({ ejercicio: ej.nombre, serie: "-", reps: "-", peso: "-", duracion: "No hecho hoy" });
  serieActual = 1;
  ultimasReps = null;
  ultimoPeso = null;
  actual++;
  if (actual < ejercicios.length) {
    cargarEjercicio();
  } else {
    guardarHistorial();
    mostrarResumen();
  }
});


let indiceEditando = null;
const modalEditar = document.getElementById("modalEditar");
const editNombre = document.getElementById("editNombre");
const editSeries = document.getElementById("editSeries");
const editReps = document.getElementById("editReps");
const editPeso = document.getElementById("editPeso");
const editSinPeso = document.getElementById("editSinPeso");
editSinPeso.addEventListener("change", function () {
  editPeso.style.display = editSinPeso.checked ? "none" : "block";
});
const editMinutos = document.getElementById("editMinutos");
const editCamposSeries = document.getElementById("editCamposSeries");
const editCamposTiempo = document.getElementById("editCamposTiempo");
const btnGuardarEditar = document.getElementById("btnGuardarEditar");
const btnCancelarEditar = document.getElementById("btnCancelarEditar");
const editDescansoMarcado = document.getElementById("editDescansoMarcado");
const editDescansoSegundos = document.getElementById("editDescansoSegundos");
const editRepsDistintas = document.getElementById("editRepsDistintas");
const editDetalleSeries = document.getElementById("editDetalleSeries");
editRepsDistintas.addEventListener("change", function () {
  editDetalleSeries.style.display = editRepsDistintas.checked ? "block" : "none";
});
editDescansoMarcado.addEventListener("change", function () {
  editDescansoSegundos.style.display = editDescansoMarcado.checked ? "block" : "none";
});

function abrirEditar(i) {
  indiceEditando = i;
  const ej = ejercicios[i];
  editNombre.value = ej.nombre;
  if (ej.tipo === "tiempo") {
    editCamposSeries.style.display = "none";
    editCamposTiempo.style.display = "block";
    editMinutos.value = Math.round(ej.segundos / 60);
  } else {
    editCamposSeries.style.display = "block";
    editCamposTiempo.style.display = "none";
    editSeries.value = ej.series;
    editReps.value = ej.reps;
    editSinPeso.checked = !!ej.sinPeso || ej.peso === 0;
    editPeso.value = ej.peso;
    editPeso.style.display = editSinPeso.checked ? "none" : "block";
  }
  editRepsDistintas.checked = !!(ej.detalleSeries && ej.detalleSeries.length);
  editDetalleSeries.value = ej.detalleSeries ? ej.detalleSeries.map(function (x) { return typeof x === "string" ? x : x.nombre; }).join("\n") : "";
  editDetalleSeries.style.display = editRepsDistintas.checked ? "block" : "none";
  editDescansoMarcado.checked = !!ej.descansoMarcado;
  editDescansoSegundos.value = ej.descansoSegundos || 30;
  editDescansoSegundos.style.display = ej.descansoMarcado ? "block" : "none";
  modalEditar.style.display = "flex";
}

btnCancelarEditar.addEventListener("click", function () {
  modalEditar.style.display = "none";
  indiceEditando = null;
});

btnGuardarEditar.addEventListener("click", function () {
  if (indiceEditando === null) return;
  const ej = ejercicios[indiceEditando];
  ej.nombre = editNombre.value.trim() || ej.nombre;
  if (ej.tipo === "tiempo") {
    const minutos = Math.max(1, Number(editMinutos.value) || 1);
    ej.segundos = minutos * 60;
    ej.datos = minutos + " min";
  } else {
    ej.series = Math.max(1, Number(editSeries.value) || 1);
    ej.reps = Math.max(1, Number(editReps.value) || 1);
    ej.sinPeso = editSinPeso.checked;
    ej.peso = editSinPeso.checked ? 0 : Math.max(1, Number(editPeso.value) || 1);
    ej.datos = ej.series + " series × " + ej.reps + " reps" + (ej.sinPeso ? " · sin peso" : " · " + ej.peso);
  }
  ej.detalleSeries = editRepsDistintas.checked ? editDetalleSeries.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean) : null;
  if (ej.detalleSeries && ej.detalleSeries.length) ej.series = ej.detalleSeries.length;
  ej.descansoMarcado = editDescansoMarcado.checked;
  ej.descansoSegundos = Math.max(1, Number(editDescansoSegundos.value) || 30);
  modalEditar.style.display = "none";
  indiceEditando = null;
  guardarRutina();
  pintarRutina();
  cargarEjercicio();
});


const pantallaHistorial = document.getElementById("pantallaHistorial");
const listaHistorial = document.getElementById("listaHistorial");
const btnVerHistorial = document.getElementById("btnVerHistorial");
const btnVolverHistorial = document.getElementById("btnVolverHistorial");

btnVerHistorial.addEventListener("click", function () {
  pantallaRutinas.style.display = "none";
  pantallaHistorial.style.display = "block";
  const historial = JSON.parse(localStorage.getItem("miHistorial")) || [];
  listaHistorial.innerHTML = "";
  if (historial.length === 0) {
    listaHistorial.innerHTML = "<div class='datosEjercicio'>Todavía no hay entrenamientos guardados.</div>";
    return;
  }
  historial.slice().reverse().forEach(function (h) {
    const bloque = document.createElement("div");
    bloque.className = "tarjetaPaso";
    bloque.style.marginTop = "16px";
    bloque.style.textAlign = "left";
    let detalle = "";
    let paso = 1;
    (h.registro || []).forEach(function (r) {
      const numero = String(paso).padStart(2, "0");
      if (r.ejercicio === "Descanso") {
        detalle += "<div class='filaPaso' style='margin-top:12px'><div>" + numero + " · Descanso entre ejercicios</div><div><strong>" + r.duracion + "</strong> ◷</div></div>";
      } else if (r.duracion === "No hecho hoy") {
        detalle += "<div class='filaPaso' style='margin-top:12px'><div><div class='nombreEjercicio'>" + numero + " · " + r.ejercicio + "</div></div><div class='chipTiempo'>No hecho hoy</div></div>";
      } else if (r.serie === "-") {
        detalle += "<div class='filaPaso' style='margin-top:12px'><div><div class='nombreEjercicio'>" + numero + " · " + r.ejercicio + "</div></div><div class='chipTiempo'>✓ " + r.duracion + "</div></div>";
      } else {
        detalle += "<div style='margin-top:12px'><div class='nombreEjercicio'>" + numero + " · " + r.ejercicio + "</div><div class='serieResumen'><span class='chipSerie'>Serie " + r.serie + "</span><span>" + r.reps + " reps · " + r.peso + " · " + r.duracion + "</span></div></div>";
      }
      paso++;
    });
    bloque.innerHTML =
      "<div class='fechaResumen'>" + h.fecha + " · " + h.hora + "</div>" +
      "<div class='nombreEjercicio' style='margin-top:12px'>" + h.rutina + "</div>" + detalle;
    listaHistorial.appendChild(bloque);
  });
  listaHistorial.style.background = "transparent";
  listaHistorial.style.padding = "0";
});

btnVolverHistorial.addEventListener("click", function () {
  pantallaHistorial.style.display = "none";
  pantallaRutinas.style.display = "block";
});


const modalSerie = document.getElementById("modalSerie");
const tituloSerie = document.getElementById("tituloSerie");
const textoSerie = document.getElementById("textoSerie");
const serieReps = document.getElementById("serieReps");
const seriePeso = document.getElementById("seriePeso");
const btnGuardarSerie = document.getElementById("btnGuardarSerie");
let seriePendiente = null;

function abrirModalSerie(ej, repsEsperadas, pesoEsperado, duracion) {
  seriePendiente = { ej: ej, duracion: duracion };
  tituloSerie.textContent = ej.nombre;
  textoSerie.textContent = ej.sinPeso || pesoEsperado === 0
    ? "Serie " + serieActual + " de " + ej.series + " · ¿Lograste las " + repsEsperadas + " repeticiones? Sin peso."
    : "Serie " + serieActual + " de " + ej.series + " · ¿Lograste las " + repsEsperadas + " repeticiones? ¿Usaste el peso " + pesoEsperado + "?";
  serieReps.value = repsEsperadas;
  seriePeso.value = pesoEsperado;
  seriePeso.style.display = ej.sinPeso || pesoEsperado === 0 ? "none" : "block";
  modalSerie.style.display = "flex";
}

btnGuardarSerie.addEventListener("click", function () {
  if (!seriePendiente) return;
  const ej = seriePendiente.ej;
  ultimasReps = Math.max(1, Number(serieReps.value) || 1);
  ultimoPeso = ej.sinPeso ? 0 : Math.max(1, Number(seriePeso.value) || 1);
  registro.push({ ejercicio: ej.nombre, serie: serieActual, reps: ultimasReps, peso: ej.sinPeso ? "sin peso" : ultimoPeso, duracion: seriePendiente.duracion });
  modalSerie.style.display = "none";
  seriePendiente = null;
  if (serieActual < ej.series) {
    serieActual++;
    inicioDescansoReal = Date.now();
    cargarEjercicio();
    if (ej.descansoMarcado) iniciarDescansoMarcado(ej.descansoSegundos || 30);
    else btnDescanso.style.display = "block";
    return;
  }
  serieActual = 1;
  ultimasReps = null;
  ultimoPeso = null;
  actual++;
  if (actual < ejercicios.length) {
    inicioDescansoReal = Date.now();
    cargarEjercicio();
    btnDescanso.style.display = "block";
  } else {
    btnDescanso.style.display = "none";
    guardarHistorial();
    mostrarResumen();
  }
});

pintarSelectorRutinas();
