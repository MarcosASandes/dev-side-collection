export function getCardActionsFormatted(demo, github, doc) {
  let actions = "";
  if (demo !== "") {
    actions += `
      <a href="${demo}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">public</span>
        Demo</a
      >
    `;
  }

  if (github !== "") {
    actions += `
      <a href="${github}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">commit</span>
        Repositorio</a
      >
    `;
  }

  if (doc !== "") {
    actions += `
      <a href="${doc}" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">docs</span>
        Doc</a
      >
    `;
  }

  return actions;
}

export function getCardTechnologiesFormatted(tech) {
  let technologies = "";
  tech.forEach((t) => {
    if (t === "HTML") {
      technologies += `
        <div class="item_info_languages_item">
          <img
            src="./utils/svgs/html-svgrepo-com.svg"
            alt="SVG de HTML"
          />
        </div>
      `;
    }

    if (t === "CSS") {
      technologies += `
        <div class="item_info_languages_item">
          <img
            src="./utils/svgs/css-svgrepo-com.svg"
            alt="SVG de CSS"
          />
        </div>
      `;
    }

    if (t === "JavaScript") {
      technologies += `
        <div class="item_info_languages_item">
          <img
            src="./utils/svgs/js-svgrepo-com.svg"
            alt="SVG de JS"
          />
        </div>
      `;
    }
  });
  return technologies;
}

export function getCategoryTranslate(c) {
  switch (c) {
    case "App":
      return "Aplicación";
    case "Bento":
      return "Bento";
    case "Landing Page":
      return "Página estática";
    case "Component":
      return "Componente";
    default:
      return "Error [*]";
  }
}

export function showNoDataSection(element) {
  const sectionNoDataStyles = window.getComputedStyle(element);
  if (sectionNoDataStyles.display === "none") {
    element.style.display = "flex";
  }
}

export function hideNoDataSection(element) {
  const sectionNoDataStyles = window.getComputedStyle(element);
  if (sectionNoDataStyles.display !== "none") {
    element.style.display = "none";
  }
}

export function showResultsSection(element) {
  const sectionResultStyles = window.getComputedStyle(element);
  if (sectionResultStyles.display === "none") {
    element.style.display = "grid";
  }
}

export function hideResultsSection(element) {
  const sectionResultStyles = window.getComputedStyle(element);
  if (sectionResultStyles.display !== "none") {
    element.style.display = "none";
  }
}