/*------------------------------------- JS DA SECTION PROJECTS ---------------------------------- */
let listButtons = ["Story","Post","Banner","Design","Trailer","More"]; // <-- Aqui adiciona filtros para os projects
const paiFilters = document.querySelector(".paiFilters");
listButtons.forEach((item) => {
   const btn = document.createElement("button")
   btn.type = "button";
   btn.classList.add("btnFilter");
   btn.textContent = item;
   paiFilters.appendChild(btn);
});
