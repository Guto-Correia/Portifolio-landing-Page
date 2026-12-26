/*------------------------------------- JS DA SECTION PROJECTS ---------------------------------- */
let listButtons = ["All", "Story", "Post", "Banner", "Design", "Trailer"]; // <-- Aqui adiciona filtros para os projects
let listProjects = [{ caminho: "imgs/proj1.png", tag: "Story" }, { caminho: "imgs/proj2.png", tag: "Post" }, { caminho: "imgs/proj3.png", tag: "Banner" }, { caminho: "imgs/proj4.png", tag: "Design" }, { caminho: "imgs/proj5.jpg", tag: "Trailer" }]; // <-- Aqui é a lista dos projetos

const paiFilters = document.querySelector(".paiFilters");
listButtons.forEach((item) => {
   const btn = document.createElement("button")
   btn.type = "button";
   btn.classList.add("btnFilter");
   if (item === "All") {
      btn.classList.add("active");
   }
   btn.textContent = item;
   btn.dataset.categoria = item;
   paiFilters.appendChild(btn);
});

const paiProjects = document.querySelector(".paiProjects");
listProjects.forEach(proj => {
   let cardProject = document.createElement("div");
   cardProject.classList.add("cardProject");
   cardProject.dataset.categoria = proj.tag;
   let imgProject = document.createElement("img");
   imgProject.src = proj.caminho;
   imgProject.alt = "Capa do Projeto";
   let h3 = document.createElement("h3");
   h3.textContent = "Story motion for sale English cources";
   let boxButtonsCard = document.createElement("div");
   boxButtonsCard.classList.add("boxButtonsCard");
   let btnCard1 = document.createElement("button");
   let btnCard2 = document.createElement("button");
   btnCard1.classList.add("btnCard");
   btnCard2.classList.add("btnCard");
   boxButtonsCard.append(btnCard1,btnCard2);
   cardProject.append(imgProject,h3,boxButtonsCard);
   paiProjects.append(cardProject);
});
