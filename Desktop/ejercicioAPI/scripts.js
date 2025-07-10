const contentWrapper = document.getElementById('contenedor-personajes');
const input = document.getElementById("search");
const url = "https://rickandmortyapi.com/api/character";

input.addEventListener("input", () => {
  const valor = input.value.trim();

  const endpoint = valor === ""
    ? "https://rickandmortyapi.com/api/character"
    : `https://rickandmortyapi.com/api/character/?name=${valor}`;

  fetch(endpoint)
    .then(response => response.json())
    .then(data => {
      if (!data.results || data.results.length === 0) {
        contentWrapper.innerHTML = "<p class='mensaje-error'>No se encontraron personajes 🛸</p>";
        return;
      }
      printData(data.results);
    })
    .catch(error => {
      console.error("Error al buscar personajes:", error);
      contentWrapper.innerHTML = "<p class='mensaje-error'>Error al buscar personajes 😢</p>";
    });
});

document.getElementById("boton-aleatorio").addEventListener("click", () => {
  const randomId = Math.floor(Math.random() * 826) + 1;
  fetch(`https://rickandmortyapi.com/api/character/${randomId}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("intro-banner").style.display = "none";
      printData([data]);
    })
    .catch(error => {
      console.error("Error al obtener personaje aleatorio:", error);
      contentWrapper.innerHTML = "<p class='mensaje-error'>No se pudo invocar al personaje 🥴</p>";
    });
});

document.querySelectorAll(".grupo-filtros button").forEach(btn => {
  btn.addEventListener("click", () => {
    const tipo = btn.dataset.type;
    const valor = btn.dataset.value;

    const endpoint = `https://rickandmortyapi.com/api/character/?${tipo}=${valor}`;

    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        if (!data.results || data.results.length === 0) {
          contentWrapper.innerHTML = "<p class='mensaje-error'>No se encontraron personajes con ese filtro 🚫</p>";
          return;
        }
        document.getElementById("intro-banner").style.display = "none";
        printData(data.results);
      })
      .catch(error => {
        console.error("Error en el filtro:", error);
        contentWrapper.innerHTML = "<p class='mensaje-error'>Ups, ocurrió un fallo dimensional 😅</p>";
      });
  });
});

document.addEventListener("DOMContentLoaded", () => {

});

contentWrapper.classList.add("warp");
setTimeout(() => contentWrapper.classList.remove("warp"), 400);

function printData(data) {
    contentWrapper.innerHTML = "";
    data.forEach(character => {
        const { name, gender, species, status, location, image } = character;
        
        const card = document.createElement('div');
        card.classList.add("card", "fade-in");
        card.innerHTML = `
                                <img src="${image}" alt="${name}">
                                <div class="card-bottom">
                                    <div class="contain">
                                        <h3 class="title">${name}</h3>
                                        <div class="tags">
                                            <p class="tag">${species}</p>
                                            <p class="tag">${status}</p>
                                            <p class="tag">${location.name}</p>
                                        </div>
                                    </div>
                                </div>
                        `;
        contentWrapper.appendChild(card)
    })
}

const trivialZona = document.getElementById("trivial-contenido");
const btnIniciarTrivial = document.getElementById("iniciar-trivial");

btnIniciarTrivial.addEventListener("click", () => {
  generarPregunta();
});

async function generarPregunta() {
  try {
  
    const idCorrecto = Math.floor(Math.random() * 826) + 1;
    const resCorrecto = await fetch(`https://rickandmortyapi.com/api/character/${idCorrecto}`);
    const personajeCorrecto = await resCorrecto.json();

    const opciones = [personajeCorrecto.name];
    while (opciones.length < 4) {
      const idFalso = Math.floor(Math.random() * 826) + 1;
      const resFalso = await fetch(`https://rickandmortyapi.com/api/character/${idFalso}`);
      const personajeFalso = await resFalso.json();
      if (!opciones.includes(personajeFalso.name)) {
        opciones.push(personajeFalso.name);
      }
    }

    mostrarPregunta(personajeCorrecto, mezclarOpciones(opciones));
  } catch (error) {
    console.error("Error al generar pregunta:", error);
    trivialZona.innerHTML = `<p class="mensaje-error">Falló el trivial interdimensional 😵</p>`;
  }
}

function mezclarOpciones(array) {
  return array.sort(() => Math.random() - 0.5);
}

function mostrarPregunta(personaje, opciones) {
  trivialZona.innerHTML = `
    <div class="trivial-card">
      <p>🕵️ ¿Quién eres?</p>
      <p><strong>Especie:</strong> ${personaje.species}</p>
      <p><strong>Estado:</strong> ${personaje.status}</p>
      <p><strong>Ubicación:</strong> ${personaje.location.name}</p>
      <p><strong>Género:</strong> ${personaje.gender}</p>
      <div class="opciones">
        ${opciones.map(nombre => `<button class="opcion">${nombre}</button>`).join("")}
      </div>
      <div id="imagen-recompensa" style="margin-top: 1rem;"></div>
    </div>
  `;

  document.querySelectorAll(".opcion").forEach(btn => {
    btn.addEventListener("click", () => {
      
      const esCorrecto = btn.textContent === personaje.name;
      btn.textContent = esCorrecto ? "✅ ¡Correcto!" : "❌ Incorrecto";
      btn.style.backgroundColor = esCorrecto ? "#07b301" : "#ff4444";
      btn.style.color = "#1e1e2f";
      document.querySelectorAll(".opcion").forEach(b => b.disabled = true);

      if (esCorrecto) {
        const imagenDiv = document.getElementById("imagen-recompensa");
        imagenDiv.innerHTML = `
          <img src="${personaje.image}" alt="${personaje.name}" class="imagen-personaje" />
          <p style="margin-top: 0.5rem;"><strong>${personaje.name}</strong> aparece en este universo 👁️</p>
        `;
      }
    });
  });
}

const frasesRick = [
  "Wubba Lubba Dub-Dub!",
  "¡Eso fue... científicamente innecesario!",
  "Morty, no toques ese botón.",
  "Hay infinitas realidades donde esto funciona mejor.",
  "Wow... ese filtro fue interdimensionalmente torpe."
];

function comentarioRick() {
  const frase = frasesRick[Math.floor(Math.random() * frasesRick.length)];
  const mensaje = document.createElement("p");
  mensaje.className = "frase-rick";
  mensaje.textContent = frase;
  document.body.appendChild(mensaje);
  setTimeout(() => mensaje.remove(), 4000);
}

document.getElementById("activar-caos").addEventListener("click", () => {
  comentarioRick();

  document.body.classList.add("caos-activo");
  setTimeout(() => {
    document.body.classList.remove("caos-activo");
  }, 400);
});



