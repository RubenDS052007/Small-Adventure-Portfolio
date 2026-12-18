// ======================================================
// ELEMENTOS PRINCIPALES
// ======================================================

const learnButton =
  document.getElementById("learnButton");

const message =
  document.getElementById("message");

const languageButton =
  document.getElementById("languageButton");

const logoButton =
  document.getElementById("logoButton");


// ======================================================
// HERO
// ======================================================

const title =
  document.getElementById("mainTitle");

const subtitle =
  document.getElementById("mainSubtitle");

const paragraph1 =
  document.getElementById("paragraph1");

const paragraph2 =
  document.getElementById("paragraph2");

const closingText =
  document.getElementById("closingText");

const footerText =
  document.getElementById("footerText");


// ======================================================
// GAMES
// ======================================================

const gameLabel =
  document.getElementById("gameLabel");

const gameVisualTitle =
  document.getElementById("gameVisualTitle");

const gameVisualText =
  document.getElementById("gameVisualText");

const gamesTag =
  document.getElementById("gamesTag");

const gamesTitle =
  document.getElementById("gamesTitle");

const gameName =
  document.getElementById("gameName");

const gameDescription =
  document.getElementById("gameDescription");

const feature1Title =
  document.getElementById("feature1Title");

const feature1Text =
  document.getElementById("feature1Text");

const feature2Title =
  document.getElementById("feature2Title");

const feature2Text =
  document.getElementById("feature2Text");

const feature3Title =
  document.getElementById("feature3Title");

const feature3Text =
  document.getElementById("feature3Text");

const downloadLink =
  document.getElementById("downloadLink");

const downloadNote =
  document.getElementById("downloadNote");


// ======================================================
// CODEX
// ======================================================

const codexTag =
  document.getElementById("codexTag");

const codexTitle =
  document.getElementById("codexTitle");

const codexDescription =
  document.getElementById("codexDescription");

const codexSearch =
  document.getElementById("codexSearch");

const clearSearch =
  document.getElementById("clearSearch");

const codexResults =
  document.getElementById("codexResults");

const noResults =
  document.getElementById("noResults");

const noResultsTitle =
  document.getElementById("noResultsTitle");

const noResultsText =
  document.getElementById("noResultsText");

const codexFilters =
  document.querySelectorAll(".codex-filter");

const codexCards =
  document.querySelectorAll(".codex-card");


// ======================================================
// SOCIAL
// ======================================================

const socialVisualLabel =
  document.getElementById("socialVisualLabel");

const socialVisualTitle =
  document.getElementById("socialVisualTitle");

const socialVisualText =
  document.getElementById("socialVisualText");

const socialTag =
  document.getElementById("socialTag");

const socialTitle =
  document.getElementById("socialTitle");

const socialName =
  document.getElementById("socialName");

const socialDescription =
  document.getElementById("socialDescription");

const socialFeature1Title =
  document.getElementById("socialFeature1Title");

const socialFeature1Text =
  document.getElementById("socialFeature1Text");

const socialFeature2Title =
  document.getElementById("socialFeature2Title");

const socialFeature2Text =
  document.getElementById("socialFeature2Text");

const socialFeature3Title =
  document.getElementById("socialFeature3Title");

const socialFeature3Text =
  document.getElementById("socialFeature3Text");

const forumLink =
  document.getElementById("forumLink");

const forumNote =
  document.getElementById("forumNote");


// ======================================================
// LORE
// ======================================================

const loreVisualLabel =
  document.getElementById("loreVisualLabel");

const loreVisualTitle =
  document.getElementById("loreVisualTitle");

const loreVisualText =
  document.getElementById("loreVisualText");

const loreTag =
  document.getElementById("loreTag");

const loreTitle =
  document.getElementById("loreTitle");

const loreName =
  document.getElementById("loreName");

const loreParagraph1 =
  document.getElementById("loreParagraph1");

const loreParagraph2 =
  document.getElementById("loreParagraph2");

const loreParagraph3 =
  document.getElementById("loreParagraph3");

const loreParagraph4 =
  document.getElementById("loreParagraph4");

const loreQuote =
  document.getElementById("loreQuote");

const loreDownloadButton =
  document.getElementById("loreDownloadButton");

const loreDownloadNote =
  document.getElementById("loreDownloadNote");


// ======================================================
// STORE
// ======================================================

const moreButton =
  document.getElementById("moreButton");

const moreDropdown =
  document.getElementById("moreDropdown");

const storeLink =
  document.getElementById("storeLink");

const moreText =
  document.getElementById("moreText");

const storeMenuText =
  document.getElementById("storeMenuText");

const storeTag =
  document.getElementById("storeTag");

const storeTitle =
  document.getElementById("storeTitle");

const storeDescription =
  document.getElementById("storeDescription");

const promoTitle =
  document.getElementById("promoTitle");

const promoText =
  document.getElementById("promoText");

const storeNote =
  document.getElementById("storeNote");


// ======================================================
// PERSONAJES DE TIENDA
// ======================================================

const char1Class =
  document.getElementById("char1Class");

const char2Class =
  document.getElementById("char2Class");

const char3Class =
  document.getElementById("char3Class");

const char4Class =
  document.getElementById("char4Class");

const char5Class =
  document.getElementById("char5Class");

const char1DamageLabel =
  document.getElementById("char1DamageLabel");

const char2DamageLabel =
  document.getElementById("char2DamageLabel");

const char3DamageLabel =
  document.getElementById("char3DamageLabel");

const char4DamageLabel =
  document.getElementById("char4DamageLabel");

const char5DamageLabel =
  document.getElementById("char5DamageLabel");


// ======================================================
// MENÚ
// ======================================================

const gamesLink =
  document.getElementById("gamesLink");

const codexLink =
  document.getElementById("codexLink");

const loreLink =
  document.getElementById("loreLink");

const socialLink =
  document.getElementById("socialLink");


// ======================================================
// PANTALLAS
// ======================================================

const screens = {

  inicio:
    document.getElementById("inicio"),

  games:
    document.getElementById("games"),

  codex:
    document.getElementById("codex"),

  lore:
    document.getElementById("lore"),

  social:
    document.getElementById("social"),

  store:
    document.getElementById("store")

};


// ======================================================
// IDIOMA
// ======================================================

let english = true;


// ======================================================
// CODEX - CATEGORÍA ACTUAL
// ======================================================

let currentCategory = "heroes";


// ======================================================
// OFERTA DIARIA DE LA TIENDA
// ======================================================

const STORE_OFFER_KEY =
  "smallAdventureDailyOffer";

const STORE_OFFER_DURATION =
  24 * 60 * 60 * 1000;


// Precios normales de los personajes
const storeCharacters = [

  {
    basePrice: 100
  },

  {
    basePrice: 250
  },

  {
    basePrice: 400
  },

  {
    basePrice: 650
  },

  {
    basePrice: 900
  }

];


// Descuentos que pueden aparecer
const storeDiscounts = [
  10,
  15,
  20
];


let dailyOfferTimer = null;

let dailyStoreOffer = null;


// ======================================================
// OBTENER / CREAR OFERTA DEL DÍA
// ======================================================

function getDailyStoreOffer() {

  const now =
    Date.now();


  // Intentar recuperar la oferta guardada
  try {

    const savedOffer =
      localStorage.getItem(
        STORE_OFFER_KEY
      );


    if (savedOffer) {

      const parsedOffer =
        JSON.parse(savedOffer);


      const validCharacter =
        Number.isInteger(
          parsedOffer.characterIndex
        ) &&
        parsedOffer.characterIndex >= 0 &&
        parsedOffer.characterIndex <
          storeCharacters.length;


      const validDiscount =
        storeDiscounts.includes(
          parsedOffer.discount
        );


      const validDate =
        Number.isFinite(
          parsedOffer.updatedAt
        );


      // Mantener la oferta durante 24 horas
      if (

        validCharacter &&
        validDiscount &&
        validDate &&
        now - parsedOffer.updatedAt <
          STORE_OFFER_DURATION

      ) {

        dailyStoreOffer =
          parsedOffer;


        return parsedOffer;

      }

    }

  } catch (error) {

    console.warn(
      "No se pudo cargar la oferta guardada.",
      error
    );

  }


  // ====================================================
  // PERSONAJE ANTERIOR
  // ====================================================

  let previousCharacterIndex =
    -1;


  try {

    const savedOffer =
      localStorage.getItem(
        STORE_OFFER_KEY
      );


    if (savedOffer) {

      const previousOffer =
        JSON.parse(savedOffer);


      if (
        Number.isInteger(
          previousOffer.characterIndex
        )
      ) {

        previousCharacterIndex =
          previousOffer.characterIndex;

      }

    }

  } catch (error) {

    console.warn(
      "No se pudo leer la oferta anterior.",
      error
    );

  }


  // ====================================================
  // ELEGIR NUEVO PERSONAJE ALEATORIO
  // ====================================================

  let characterIndex;


  do {

    characterIndex =
      Math.floor(
        Math.random() *
          storeCharacters.length
      );


  } while (

    storeCharacters.length > 1 &&
    characterIndex ===
      previousCharacterIndex

  );


  // ====================================================
  // ELEGIR DESCUENTO ALEATORIO
  // ====================================================

  const discount =
    storeDiscounts[
      Math.floor(
        Math.random() *
          storeDiscounts.length
      )
    ];


  // ====================================================
  // CREAR OFERTA
  // ====================================================

  const newOffer = {

    characterIndex:
      characterIndex,

    discount:
      discount,

    updatedAt:
      now

  };


  dailyStoreOffer =
    newOffer;


  // Guardar en el navegador
  try {

    localStorage.setItem(

      STORE_OFFER_KEY,

      JSON.stringify(
        newOffer
      )

    );

  } catch (error) {

    console.warn(
      "No se pudo guardar la oferta.",
      error
    );

  }


  return newOffer;

}


// ======================================================
// APLICAR OFERTA A LA TIENDA
// ======================================================

function applyDailyStoreOffer() {

  const characterCards =
    document.querySelectorAll(
      ".character-card"
    );


  if (
    characterCards.length === 0
  ) {

    return;

  }


  const offer =
    getDailyStoreOffer();


  characterCards.forEach(
    (card, index) => {


      const priceElement =
        card.querySelector(
          ".character-price"
        );


      if (!priceElement) {

        return;

      }


      // Guardar el precio original
      // solamente la primera vez
      if (
        !priceElement.dataset.normalPriceHtml
      ) {

        priceElement.dataset.normalPriceHtml =
          priceElement.innerHTML;

      }


      // Ocultar las promociones
      // antiguas para dejar solamente
      // la oferta diaria
      card
        .querySelectorAll(
          ".promo-badge"
        )
        .forEach((badge) => {

          badge.style.display =
            "none";

        });


      // Eliminar insignias diarias anteriores
      card
        .querySelectorAll(
          ".daily-offer-badge"
        )
        .forEach((badge) => {

          badge.remove();

        });


      // Restaurar precio original
      priceElement.innerHTML =
        priceElement.dataset.normalPriceHtml;


      card.classList.remove(
        "daily-offer-character"
      );


      // Si no es el personaje seleccionado,
      // dejarlo con su precio normal
      if (
        index !==
        offer.characterIndex
      ) {

        return;

      }


      const characterData =
        storeCharacters[index];


      // ==================================================
      // CALCULAR PRECIO CON DESCUENTO
      // ==================================================

      const discountMultiplier =
        1 -
        offer.discount / 100;


      const discountedPrice =
        Math.round(

          characterData.basePrice *
          discountMultiplier

        );


      // ==================================================
      // CAMBIAR PRECIO
      // ==================================================

      priceElement.innerHTML =
        `${discountedPrice} 🪙 <del>${characterData.basePrice} 🪙</del>`;


      // ==================================================
      // CREAR INSIGNIA
      // ==================================================

      const offerBadge =
        document.createElement(
          "span"
        );


      offerBadge.className =
        "character-badge promo-badge daily-offer-badge";


      offerBadge.textContent =
        english
          ? `${offer.discount}% OFF`
          : `${offer.discount}% DE DESCUENTO`;


      card.prepend(
        offerBadge
      );


      // Marcar personaje en oferta
      card.classList.add(
        "daily-offer-character"
      );

    }
  );

}


// ======================================================
// ACTUALIZAR TEXTO DE LA OFERTA
// AL CAMBIAR DE IDIOMA
// ======================================================

function updateDailyOfferLanguage() {

  const offerBadge =
    document.querySelector(
      ".daily-offer-badge"
    );


  if (
    !offerBadge ||
    !dailyStoreOffer
  ) {

    return;

  }


  offerBadge.textContent =
    english

      ? `${dailyStoreOffer.discount}% OFF`

      : `${dailyStoreOffer.discount}% DE DESCUENTO`;

}


// ======================================================
// PROGRAMAR CAMBIO DE OFERTA
// ======================================================

function scheduleDailyStoreOffer() {

  if (
    dailyOfferTimer !== null
  ) {

    clearTimeout(
      dailyOfferTimer
    );

  }


  let remainingTime =
    STORE_OFFER_DURATION;


  try {

    const savedOffer =
      localStorage.getItem(
        STORE_OFFER_KEY
      );


    if (savedOffer) {

      const parsedOffer =
        JSON.parse(savedOffer);


      if (
        Number.isFinite(
          parsedOffer.updatedAt
        )
      ) {

        remainingTime =
          Math.max(

            1000,

            STORE_OFFER_DURATION -
            (
              Date.now() -
              parsedOffer.updatedAt
            )

          );

      }

    }

  } catch (error) {

    console.warn(
      "No se pudo calcular el tiempo de la oferta.",
      error
    );

  }


  dailyOfferTimer =
    setTimeout(

      () => {


        // Eliminar la oferta anterior
        dailyStoreOffer =
          null;


        try {

          localStorage.removeItem(
            STORE_OFFER_KEY
          );

        } catch (error) {

          console.warn(
            "No se pudo reiniciar la oferta.",
            error
          );

        }


        // Crear una nueva oferta
        applyDailyStoreOffer();


        // Volver a programar
        // las siguientes 24 horas
        scheduleDailyStoreOffer();

      },

      remainingTime + 100

    );

}


// ======================================================
// INICIALIZAR OFERTA DIARIA
// ======================================================

function initializeDailyStoreOffer() {

  applyDailyStoreOffer();

  scheduleDailyStoreOffer();

}


// ======================================================
// CAMBIO DE PANTALLA
// ======================================================

function showScreen(screen) {

  Object.values(screens).forEach((section) => {

    section.classList.remove("active-screen");

  });


  screen.classList.add("active-screen");

}


// ======================================================
// CERRAR MORE
// ======================================================

function closeMoreMenu() {

  moreDropdown.classList.remove("show");

  moreButton.classList.remove("open");

}


// ======================================================
// LOGO → INICIO
// ======================================================

logoButton.addEventListener("click", (event) => {

  event.preventDefault();

  closeMoreMenu();

  showScreen(screens.inicio);

});


// ======================================================
// GAMES
// ======================================================

gamesLink.addEventListener("click", (event) => {

  event.preventDefault();

  closeMoreMenu();

  showScreen(screens.games);

});


// ======================================================
// CODEX
// ======================================================

codexLink.addEventListener("click", (event) => {

  event.preventDefault();

  closeMoreMenu();

  showScreen(screens.codex);

  updateCodex();

});


// ======================================================
// LORE
// ======================================================

loreLink.addEventListener("click", (event) => {

  event.preventDefault();

  closeMoreMenu();

  showScreen(screens.lore);

});


// ======================================================
// SOCIAL
// ======================================================

socialLink.addEventListener("click", (event) => {

  event.preventDefault();

  closeMoreMenu();

  showScreen(screens.social);

});


// ======================================================
// MORE
// ======================================================

moreButton.addEventListener("click", (event) => {

  event.stopPropagation();

  moreDropdown.classList.toggle("show");

  moreButton.classList.toggle("open");

});


// ======================================================
// STORE
// ======================================================

storeLink.addEventListener("click", (event) => {

  event.stopPropagation();

  closeMoreMenu();

  showScreen(screens.store);

});


// ======================================================
// CERRAR DESPLEGABLE
// ======================================================

document.addEventListener("click", () => {

  closeMoreMenu();

});


// ======================================================
// LEARN MORE
// ======================================================

learnButton.addEventListener("click", () => {

  message.hidden =
    !message.hidden;


  if (english) {

    learnButton.textContent =
      message.hidden
        ? "LEARN MORE"
        : "CLOSE";

  } else {

    learnButton.textContent =
      message.hidden
        ? "MÁS INFORMACIÓN"
        : "CERRAR";

  }

});


// ======================================================
// LINK DEL JUEGO
// ======================================================

downloadLink.addEventListener("click", (event) => {

  if (!downloadLink.getAttribute("href")) {

    event.preventDefault();

  }

});


// ======================================================
// LINK DEL FORO
// ======================================================

forumLink.addEventListener("click", (event) => {

  if (!forumLink.getAttribute("href")) {

    event.preventDefault();

  }

});


// ======================================================
// CODEX - CAMBIAR FILTRO
// ======================================================

codexFilters.forEach((filter) => {

  filter.addEventListener("click", () => {

    currentCategory =
      filter.dataset.category;


    codexFilters.forEach((item) => {

      item.classList.remove("active");

    });


    filter.classList.add("active");


    updateCodex();

  });

});


// ======================================================
// CODEX - BÚSQUEDA
// ======================================================

codexSearch.addEventListener("input", () => {

  updateCodex();

});


// ======================================================
// CODEX - LIMPIAR BÚSQUEDA
// ======================================================

clearSearch.addEventListener("click", () => {

  codexSearch.value = "";

  updateCodex();

  codexSearch.focus();

});


// ======================================================
// ACTUALIZAR CODEX
// ======================================================

function updateCodex() {

  const search =
    codexSearch.value
      .toLowerCase()
      .trim();


  let visibleCards = 0;


  codexCards.forEach((card) => {


    const category =
      card.dataset.category;


    const searchText =
      card.dataset.search.toLowerCase();


    const categoryMatch =
      currentCategory === "all" ||
      category === currentCategory;


    const searchMatch =
      search === "" ||
      searchText.includes(search);


    if (categoryMatch && searchMatch) {

      card.classList.remove("hidden-card");

      visibleCards++;

    } else {

      card.classList.add("hidden-card");

    }

  });


  if (visibleCards === 0) {

    noResults.hidden = false;

  } else {

    noResults.hidden = true;

  }

}


// ======================================================
// CARGAR CODEX
// ======================================================

updateCodex();


// ======================================================
// INICIAR OFERTA DIARIA
// ======================================================

initializeDailyStoreOffer();


// ======================================================
// ACTUALIZAR ELEMENTOS CON DATA-EN / DATA-ES
// ======================================================

function updateDataTranslations() {

  const elements =
    document.querySelectorAll(
      "[data-en][data-es]"
    );


  elements.forEach((element) => {

    element.textContent =
      english
        ? element.dataset.en
        : element.dataset.es;

  });

}


// ======================================================
// CAMBIO DE IDIOMA
// ======================================================

languageButton.addEventListener("click", () => {


  // ====================================================
  // INGLÉS → ESPAÑOL
  // ====================================================

  if (english) {


    languageButton.textContent =
      "ES";


    // HERO

    title.textContent =
      "PEQUEÑA AVENTURA";


    subtitle.textContent =
      "EXPLORA ✦ DESCUBRE ✦ CONSTRUYE ✦ COMBATE";


    paragraph1.textContent =
      "Small Adventure es un encantador mundo 2D donde valientes héroes exploran reinos olvidados, descubren tesoros ocultos y luchan contra temibles criaturas.";


    paragraph2.innerHTML =
      "Una aventura te espera.<br>" +
      "Explora antiguos calabozos, bosques encantados y misteriosas cuevas donde acechan peligros. " +
      "Descubre poderosos artefactos que guardan los secretos del reino.";


    closingText.textContent =
      "Emprende el viaje. Defiende el reino. Tu pequeña aventura comienza ahora.";


    message.textContent =
      "¡Tu aventura está a punto de comenzar!";


    // MENÚ

    gamesLink.textContent =
      "JUEGOS";


    codexLink.textContent =
      "CÓDEX";


    loreLink.textContent =
      "HISTORIA";


    socialLink.textContent =
      "SOCIAL";


    moreText.textContent =
      "MÁS";


    storeMenuText.textContent =
      "TIENDA";


    // GAMES

    gameLabel.textContent =
      "AVENTURA 2D";


    gameVisualTitle.innerHTML =
      "PEQUEÑA<br>AVENTURA";


    gameVisualText.textContent =
      "Un mundo de reinos olvidados, peligrosos calabozos y tesoros legendarios.";


    gamesTag.textContent =
      "EL JUEGO";


    gamesTitle.textContent =
      "DESCARGA EL JUEGO";


    gameName.textContent =
      "PEQUEÑA AVENTURA";


    gameDescription.textContent =
      "Descarga Small Adventure y comienza tu aventura a través de reinos olvidados, peligrosos calabozos, bosques encantados y misteriosas cuevas.";


    feature1Title.textContent =
      "COMBATE";


    feature1Text.textContent =
      "Enfréntate a criaturas peligrosas.";


    feature2Title.textContent =
      "EXPLORA";


    feature2Text.textContent =
      "Descubre lugares misteriosos.";


    feature3Title.textContent =
      "DESCUBRE";


    feature3Text.textContent =
      "Encuentra tesoros y artefactos ocultos.";


    downloadLink.textContent =
      "DESCARGAR JUEGO";


    downloadNote.textContent =
      "El enlace de descarga estará disponible pronto";


    // CODEX

    codexTag.textContent =
      "EL CODEX";


    codexTitle.textContent =
      "CODEX DEL AVENTURERO";


    codexDescription.textContent =
      "Busca en el mundo de Small Adventure y descubre sus héroes, criaturas y jefes.";


    codexSearch.placeholder =
      "Busca en el códex...";


    document.getElementById(
      "heroesFilter"
    ).innerHTML =
      "⚔ <span>PERSONAJES</span>";


    document.getElementById(
      "creaturesFilter"
    ).innerHTML =
      "🐉 <span>MONSTRUOS</span>";


    document.getElementById(
      "bossesFilter"
    ).innerHTML =
      "👑 <span>JEFES</span>";


    document.getElementById(
      "allFilter"
    ).innerHTML =
      "✦ <span>TODOS</span>";


    noResultsTitle.textContent =
      "NO SE ENCONTRARON RESULTADOS";


    noResultsText.textContent =
      "Prueba otra búsqueda o categoría.";


    updateDataTranslations();


    // SOCIAL

    socialVisualLabel.textContent =
      "COMUNIDAD";


    socialVisualTitle.innerHTML =
      "ÚNETE A LA<br>AVENTURA";


    socialVisualText.textContent =
      "Conoce a otros jugadores, comparte tus descubrimientos y habla sobre Small Adventure.";


    socialTag.textContent =
      "COMUNIDAD";


    socialTitle.textContent =
      "ÚNETE A NUESTRO FORO";


    socialName.textContent =
      "COMUNIDAD SMALL ADVENTURE";


    socialDescription.textContent =
      "Entra al foro oficial de Small Adventure para conocer a otros jugadores, hablar sobre el juego, compartir ideas y formar parte de la comunidad.";


    socialFeature1Title.textContent =
      "CONVERSA";


    socialFeature1Text.textContent =
      "Habla sobre el juego y sus aventuras.";


    socialFeature2Title.textContent =
      "COMPARTE";


    socialFeature2Text.textContent =
      "Comparte descubrimientos, ideas y experiencias.";


    socialFeature3Title.textContent =
      "COMUNIDAD";


    socialFeature3Text.textContent =
      "Conoce a otros jugadores de Small Adventure.";


    forumLink.textContent =
      "VISITAR FORO";


    forumNote.textContent =
      "El foro estará disponible próximamente";


    // LORE

    loreVisualLabel.textContent =
      "LA LEYENDA";


    loreVisualTitle.innerHTML =
      "VANGUARDIA<br>DE LA<br>LUZ";


    loreVisualText.textContent =
      "Un mundo marcado por la magia, el conflicto y la búsqueda del equilibrio.";


    loreTag.textContent =
      "LA HISTORIA";


    loreTitle.textContent =
      "LA LEYENDA DEL PRISMA";


    loreName.textContent =
      "EL ORIGEN DE ABSOLTUS";


    loreParagraph1.textContent =
      "Hace miles de años, los humanos vivían junto a elfos, orcos y alquimistas mientras enfrentaban la amenaza de los Destirrius, criaturas nacidas de la oscuridad presente en la magia.";


    loreParagraph2.textContent =
      "Las distintas razas aprendieron a colaborar, y los alquimistas descubrieron que la magia era un poder extraordinario que también podía exigir un precio terrible cuando se llevaba más allá de sus límites.";


    loreParagraph3.textContent =
      "Con el tiempo surgió el reino de Absoltus bajo el gobierno de Hirocles Artemisa III. Su hijo Dionisio creció como un guerrero hábil y compasivo, pero su relación con una Destirrius llamada Emelta cambiaría todo.";


    loreParagraph4.textContent =
      "Su vínculo prohibido terminó en persecución y tragedia. Después de sus muertes, los distintos territorios se reunieron para decidir el futuro del mundo y crear una forma de contener la magia, preservar el equilibrio y debilitar a los Destirrius.";


    loreQuote.textContent =
      "La magia es un recurso valioso. Pero en las manos equivocadas, utilizada por egoísmo o llevada más allá de sus límites, siempre exige un precio.";


    loreDownloadButton.textContent =
      "DESCARGAR HISTORIA";


    loreDownloadNote.textContent =
      "Documento completo no incluido en esta demo pública";


    // STORE

    storeTag.textContent =
      "LA TIENDA";


    storeTitle.textContent =
      "TIENDA DE PERSONAJES";


    storeDescription.textContent =
      "Elige a tu héroe y prepárate para tu próxima aventura.";


    promoTitle.textContent =
      "PROMOCIONES ESPECIALES";


    promoText.textContent =
      "Ofertas limitadas disponibles";


    char1Class.textContent =
      "CABALLERO";


    char2Class.textContent =
      "CABALLERO SOMBRÍO";


    char3Class.textContent =
      "BERSERKER";


    char4Class.textContent =
      "EXPLORADORA ARCANA";


    char5Class.textContent =
      "CABALLERO DRAGÓN";


    char1DamageLabel.textContent =
      "DAÑO";


    char2DamageLabel.textContent =
      "DAÑO";


    char3DamageLabel.textContent =
      "DAÑO";


    char4DamageLabel.textContent =
      "DAÑO";


    char5DamageLabel.textContent =
      "DAÑO";


    document
      .querySelectorAll(".character-button")
      .forEach((button) => {

        button.textContent =
          "SELECCIONAR";

      });


    storeNote.textContent =
      "La compra de personajes estará disponible cuando la tienda sea lanzada.";


    footerText.textContent =
      "© Pequeña Aventura";


    learnButton.textContent =
      message.hidden
        ? "MÁS INFORMACIÓN"
        : "CERRAR";


    english = false;


    // Actualizar texto de la oferta
    updateDailyOfferLanguage();

  }


  // ====================================================
  // ESPAÑOL → INGLÉS
  // ====================================================

  else {


    languageButton.textContent =
      "ES";


    // HERO

    title.textContent =
      "SMALL ADVENTURE";


    subtitle.textContent =
      "EXPLORE ✦ DISCOVER ✦ BUILD ✦ BATTLE";


    paragraph1.textContent =
      "Small Adventure is a charming 2D world where brave heroes explore forgotten kingdoms, discover hidden treasures, and battle fearsome creatures.";


    paragraph2.innerHTML =
      "A journey awaits.<br>" +
      "Explore ancient dungeons, enchanted forests, and mysterious caves where dangers lurk. " +
      "Discover powerful artifacts that guard the realm's secrets.";


    closingText.textContent =
      "Embark on the journey. Defend the realm. Your Small Adventure begins now.";


    message.textContent =
      "Your adventure is about to begin!";


    // MENÚ

    gamesLink.textContent =
      "GAMES";


    codexLink.textContent =
      "CODEX";


    loreLink.textContent =
      "LORE";


    socialLink.textContent =
      "SOCIAL";


    moreText.textContent =
      "MORE";


    storeMenuText.textContent =
      "STORE";


    // GAMES

    gameLabel.textContent =
      "2D ADVENTURE";


    gameVisualTitle.innerHTML =
      "SMALL<br>ADVENTURE";


    gameVisualText.textContent =
      "A world of forgotten kingdoms, dangerous dungeons and legendary treasures.";


    gamesTag.textContent =
      "THE GAME";


    gamesTitle.textContent =
      "DOWNLOAD THE GAME";


    gameName.textContent =
      "SMALL ADVENTURE";


    gameDescription.textContent =
      "Download Small Adventure and begin your journey through forgotten kingdoms, dangerous dungeons, enchanted forests and mysterious caves.";


    feature1Title.textContent =
      "COMBAT";


    feature1Text.textContent =
      "Fight dangerous creatures.";


    feature2Title.textContent =
      "EXPLORE";


    feature2Text.textContent =
      "Discover mysterious places.";


    feature3Title.textContent =
      "DISCOVER";


    feature3Text.textContent =
      "Find hidden treasures and artifacts.";


    downloadLink.textContent =
      "DOWNLOAD GAME";


    downloadNote.textContent =
      "Download link coming soon";


    // CODEX

    codexTag.textContent =
      "THE CODEX";


    codexTitle.textContent =
      "ADVENTURER'S CODEX";


    codexDescription.textContent =
      "Search the world of Small Adventure and discover its heroes, creatures and bosses.";


    codexSearch.placeholder =
      "Search the codex...";


    document.getElementById(
      "heroesFilter"
    ).innerHTML =
      "⚔ <span>HEROES</span>";


    document.getElementById(
      "creaturesFilter"
    ).innerHTML =
      "🐉 <span>CREATURES</span>";


    document.getElementById(
      "bossesFilter"
    ).innerHTML =
      "👑 <span>BOSSES</span>";


    document.getElementById(
      "allFilter"
    ).innerHTML =
      "✦ <span>ALL</span>";


    noResultsTitle.textContent =
      "NO RESULTS FOUND";


    noResultsText.textContent =
      "Try another search or category.";


    updateDataTranslations();


    // SOCIAL

    socialVisualLabel.textContent =
      "COMMUNITY";


    socialVisualTitle.innerHTML =
      "JOIN THE<br>ADVENTURE";


    socialVisualText.textContent =
      "Meet other players, share your discoveries and talk about Small Adventure.";


    socialTag.textContent =
      "COMMUNITY";


    socialTitle.textContent =
      "JOIN OUR FORUM";


    socialName.textContent =
      "SMALL ADVENTURE COMMUNITY";


    socialDescription.textContent =
      "Enter the official Small Adventure forum to meet other players, discuss the game, share ideas and become part of the community.";


    socialFeature1Title.textContent =
      "DISCUSS";


    socialFeature1Text.textContent =
      "Talk about the game and its adventures.";


    socialFeature2Title.textContent =
      "SHARE";


    socialFeature2Text.textContent =
      "Share discoveries, ideas and experiences.";


    socialFeature3Title.textContent =
      "COMMUNITY";


    socialFeature3Text.textContent =
      "Meet other Small Adventure players.";


    forumLink.textContent =
      "VISIT FORUM";


    forumNote.textContent =
      "Forum coming soon";


    // LORE

    loreVisualLabel.textContent =
      "THE LEGEND";


    loreVisualTitle.innerHTML =
      "VANGUARD<br>OF THE<br>LIGHT";


    loreVisualText.textContent =
      "A world shaped by magic, conflict and the search for balance.";


    loreTag.textContent =
      "THE LORE";


    loreTitle.textContent =
      "THE LEGEND OF THE PRISM";


    loreName.textContent =
      "THE ORIGIN OF ABSOLTUS";


    loreParagraph1.textContent =
      "Thousands of years ago, humans lived alongside elves, orcs and alchemists while facing the threat of the Destirrius, creatures born from the darkness within magic.";


    loreParagraph2.textContent =
      "The different races learned to work together, and the alchemists discovered that magic was an extraordinary power that could also demand a terrible price when pushed beyond its limits.";


    loreParagraph3.textContent =
      "In time, the human kingdom of Absoltus rose under the rule of Hirocles Artemisa III. His son Dionisio grew into a skilled and compassionate warrior, but his relationship with a Destirrius named Emelta would change everything.";


    loreParagraph4.textContent =
      "Their forbidden bond led to persecution and tragedy. After their deaths, the different territories gathered to decide the future of the world and create a way to contain magic, preserve balance and weaken the Destirrius.";


    loreQuote.textContent =
      "Magic is a valuable resource. But in the wrong hands, used for selfishness or pushed beyond its limits, it always demands a price.";


    loreDownloadButton.textContent =
      "DOWNLOAD STORY";


    loreDownloadNote.textContent =
      "Full story document not included in this public demo";


    // STORE

    storeTag.textContent =
      "THE SHOP";


    storeTitle.textContent =
      "CHARACTER STORE";


    storeDescription.textContent =
      "Choose your hero and prepare for your next adventure.";


    promoTitle.textContent =
      "SPECIAL PROMOTIONS";


    promoText.textContent =
      "Limited offers available";


    char1Class.textContent =
      "KNIGHT";


    char2Class.textContent =
      "SHADOW KNIGHT";


    char3Class.textContent =
      "BERSERKER";


    char4Class.textContent =
      "ARCANE RANGER";


    char5Class.textContent =
      "DRAGON KNIGHT";


    char1DamageLabel.textContent =
      "DAMAGE";


    char2DamageLabel.textContent =
      "DAMAGE";


    char3DamageLabel.textContent =
      "DAMAGE";


    char4DamageLabel.textContent =
      "DAMAGE";


    char5DamageLabel.textContent =
      "DAMAGE";


    document
      .querySelectorAll(".character-button")
      .forEach((button) => {

        button.textContent =
          "SELECT";

      });


    storeNote.textContent =
      "Character purchases will be available when the store launches.";


    footerText.textContent =
      "© Small Adventure";


    learnButton.textContent =
      message.hidden
        ? "LEARN MORE"
        : "CLOSE";


    english = true;


    // Actualizar texto de la oferta
    updateDailyOfferLanguage();

  }


  // Mantiene actualizado el filtro
  updateCodex();

});

// Public portfolio: keep the private story document out of the demo.
loreDownloadButton.addEventListener('click', (event) => event.preventDefault());
