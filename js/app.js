// ==========================
// ESTADO GLOBAL SIMPLE
// ==========================
const state = {
    loading: false
};

// ==========================
// UTILIDADES
// ==========================
const clearContainer = (container) => {
    container.innerHTML = "";
};

const setLoading = (container, message = "Cargando...") => {
    container.innerHTML = `<p>${message}</p>`;
};

const createCard = (title, img, extra = "") => {
    const fallback = "https://via.placeholder.com/200x200?text=No+Image";

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${img || fallback}" alt="${title}">
        <h3>${title}</h3>
        <p>${extra}</p>
    `;

    return card;
};

// ==========================
// RICK AND MORTY (FETCH)
// ==========================
const btnRick = document.getElementById("btnRick");

btnRick.addEventListener("click", async() => {
    if (state.loading) return;

    const container = document.getElementById("rickContainer");
    state.loading = true;
    btnRick.disabled = true;

    clearContainer(container);
    setLoading(container);

    try {
        const res = await fetch("https://rickandmortyapi.com/api/character");
        const data = await res.json();

        clearContainer(container);

        data.results.slice(0, 6).forEach(char => {
            const card = createCard(
                char.name,
                char.image,
                `Especie: ${char.species}`
            );

            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = "<p>Error cargando personajes</p>";
        console.error(error);
    }

    state.loading = false;
    btnRick.disabled = false;
});


// ==========================
// TVMAZE (AXIOS)
// ==========================
const btnTV = document.getElementById("btnTV");

btnTV.addEventListener("click", async() => {
    if (state.loading) return;

    const query = document.getElementById("tvQuery").value.trim();
    const container = document.getElementById("tvContainer");

    if (!query) {
        alert("Escribe una serie");
        return;
    }

    state.loading = true;
    btnTV.disabled = true;

    clearContainer(container);
    setLoading(container, "Buscando...");

    try {
        const res = await axios.get(`https://api.tvmaze.com/search/shows?q=${query}`);

        clearContainer(container);

        if (res.data.length === 0) {
            container.innerHTML = "<p>Sin resultados</p>";
        } else {
            res.data.slice(0, 6).forEach(item => {
                const show = item.show;

                const card = createCard(
                    show.name,
                    show.image ? show.image.medium : null,
                    `Rating: ${show.rating.average || "N/A"}`
                );

                container.appendChild(card);
            });
        }

    } catch (error) {
        container.innerHTML = "<p>Error en búsqueda</p>";
        console.error(error);
    }

    state.loading = false;
    btnTV.disabled = false;
});


// ==========================
// MEMES (FETCH SIMPLE)
// ==========================
const btnMemes = document.getElementById("btnMemes");

btnMemes.addEventListener("click", async() => {
    if (state.loading) return;

    const container = document.getElementById("memeContainer");

    state.loading = true;
    btnMemes.disabled = true;

    clearContainer(container);
    setLoading(container, "Cargando memes...");

    try {
        const res = await fetch("https://api.imgflip.com/get_memes");
        const data = await res.json();

        clearContainer(container);

        data.data.memes.slice(0, 6).forEach(meme => {
            const card = createCard(
                meme.name,
                meme.url
            );

            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = "<p>Error cargando memes</p>";
        console.error(error);
    }

    state.loading = false;
    btnMemes.disabled = false;
});