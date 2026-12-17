import { getProjects, getCategoryOptions } from "./data.js";
import {
  getCardActionsFormatted,
  getCardTechnologiesFormatted,
  getCategoryTranslate,
  showNoDataSection,
  hideNoDataSection,
  showResultsSection,
  hideResultsSection,
} from "./utils.js";

let projects = [];
const categories = getCategoryOptions();

const filters = {
  searchTerm: "",
  category: "all",
};

const mobileIconMenu = document.querySelector(".mobile_icon");
const mobileMenuOptions = document.querySelector(".mobile_menu");
const filtersForm = document.querySelector("#filters_form");
const inputTextFilter = document.querySelector("#txtProjectFilter");
const selectCategoryFilter = document.querySelector("#slcCategory");
const resetButtonForm = document.querySelector(".form_reset_btn");
const sectionProjectsList = document.querySelector(".m_projects_list");
const sectionNoData = document.querySelector(".no_projects_data");
const mobileOptionsLinks = document.querySelectorAll('.mobileOption-link');

document.addEventListener("DOMContentLoaded", async () => {
  await showData();
});

mobileOptionsLinks.forEach(e => {
  e.addEventListener('click', toggleMobileMenu);
});

mobileIconMenu.addEventListener("click", toggleMobileMenu);
inputTextFilter.addEventListener("input", applyFilters);
selectCategoryFilter.addEventListener("change", applyFilters);
resetButtonForm.addEventListener("click", resetSearch);

async function applyFilters(e) {
  if (e.target.id === "txtProjectFilter") {
    filters.searchTerm = e.target.value;
  }

  if (e.target.id === "slcCategory") {
    filters.category = e.target.value;
  }
  
  await showData();
}

async function resetSearch(e) {
  e.preventDefault();
  filtersForm.reset();
  filters.category = "all";
  filters.searchTerm = "";
  
  await showData();
}

function printProjects() {
  if (projects.length > 0) {
    // Limpieza del html para que no hayan repetidos
    sectionProjectsList.innerHTML = "";
    hideNoDataSection(sectionNoData);
    showResultsSection(sectionProjectsList);

    projects.forEach((p) => {
      createProjectArticle(p);
    });
  } else {
    hideResultsSection(sectionProjectsList);
    showNoDataSection(sectionNoData);
  }
}

function createProjectArticle(project) {
  const {
    id,
    title,
    description,
    category,
    technologies,
    image,
    demo,
    github,
    doc,
  } = project;

  const articleElement = document.createElement("article");
  articleElement.classList.add("m_projects_list_item");
  articleElement.dataset.id = id;

  // Div contenedor de la imagen
  const divImageContainer = document.createElement("div");
  divImageContainer.classList.add("item_image_container");
  divImageContainer.classList.add("item_image_card_rounded_top");

  // Image
  const imageElement = document.createElement("img");
  imageElement.classList.add("item_image_card_rounded_top");
  imageElement.src = image;
  imageElement.alt = `Imagen del proyecto: ${title}`;
  divImageContainer.appendChild(imageElement);

  // Div de la información del proyecto
  const divInfoContainer = document.createElement("div");
  divInfoContainer.classList.add("item_info");

  // Elementos del div de info
  const infoSpanElement = document.createElement("span");
  infoSpanElement.textContent = category.toUpperCase();
  divInfoContainer.appendChild(infoSpanElement);

  const infoTitleElement = document.createElement("h3");
  infoTitleElement.textContent = title;
  divInfoContainer.appendChild(infoTitleElement);

  const infoDescriptionElement = document.createElement("p");
  infoDescriptionElement.textContent = description;
  divInfoContainer.appendChild(infoDescriptionElement);

  // Technologies
  const divTechnologiesContainer = document.createElement("div");
  divTechnologiesContainer.classList.add("item_info_languages");
  let technologiesHTML = getCardTechnologiesFormatted(technologies);
  divTechnologiesContainer.innerHTML =
    technologiesHTML.length > 0 ? technologiesHTML : "";
  divInfoContainer.appendChild(divTechnologiesContainer);

  // Actions
  const divActionsContainer = document.createElement("div");
  divActionsContainer.classList.add("item_actions");
  let actionsHTML = getCardActionsFormatted(demo, github, doc);
  divActionsContainer.innerHTML = actionsHTML.length > 0 ? actionsHTML : "";

  // Agregar todo al article
  articleElement.appendChild(divImageContainer);
  articleElement.appendChild(divInfoContainer);
  articleElement.appendChild(divActionsContainer);

  // Agregar el article al HTML
  sectionProjectsList.appendChild(articleElement);
}

fillCategorySelect();
function fillCategorySelect() {
  categories.forEach((c) => {
    selectCategoryFilter.innerHTML += `
            <option value="${c}">${getCategoryTranslate(c)}</option>
        `;
  });
}

// Abrir y cerrar el menú móvil
function toggleMobileMenu() {
  const menuStyles = window.getComputedStyle(mobileMenuOptions);

  if (menuStyles.display === "none") {
    mobileMenuOptions.classList.remove("is-closing");
    mobileMenuOptions.style.display = "grid";
  } else if (!mobileMenuOptions.classList.contains("is-closing")) {
    mobileMenuOptions.classList.add("is-closing");

    const onCloseEnd = (e) => {
      if (e.target === mobileMenuOptions) {
        mobileMenuOptions.style.display = "none";
        mobileMenuOptions.classList.remove("is-closing");
        mobileMenuOptions.removeEventListener("animationend", onCloseEnd);
      }
    };

    mobileMenuOptions.addEventListener("animationend", onCloseEnd);
  }
}

async function showData(){
  projects = await getProjects(filters);
  printProjects();
}