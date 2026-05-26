// Exercice 1.1

// 1. selection par id
let titre = document.getElementById("titre-principal");
console.log(titre);

// 2. selection par balise <p>
let allP = document.getElementsByTagName("p");
console.log(allP);

// 3. selection par classe
let para = document.getElementsByClassName("para");
console.log(paras);

// 4. element inexistant+++
let test = document.getElementById("zone-inexistante");
console.log(test);
  





// exercice 1.2


// span etiquette
const span = document.querySelector(".etiquette");
console.log(span);

// div bloc
const bloc = document.querySelector("#bloc");
console.log(bloc);

// جميع p داخل bloc
const pInside = document.querySelectorAll("#bloc p");
console.log(pInside);

// para + emphase
const emphase = document.querySelector(".para.emphase");
console.log(emphase);





//exercice 1.3
const bloc = document.querySelector("#bloc");

// 1. childNodes
console.log(bloc.childNodes);
console.log(bloc.childNodes.length);

// 2. children (HTML elements only)
console.log(bloc.children);
console.log(bloc.children.length);

// 3. next sibling
const secondPara = bloc.children[1];
console.log(secondPara.nextElementSibling);

// 4. previous sibling
console.log(secondPara.previousElementSibling);

// 5. parent
console.log(bloc.parentElement);





//partie2

// 1. changer le titre
document.getElementById("titre-principal").textContent =
  "TP DOM - En cours";

// 2. 1 ere paragraphe
document.querySelector(".para").textContent =
  "Paragraphe A - modifie";

// 3. innerHTML
document.querySelector(".etiquette").innerHTML =
  "<strong>Bloc modifie</strong>";


  //exercice 2.2
    


  const bloc = document.querySelector("#bloc");

// 1. background color
bloc.style.backgroundColor = "#e8f4fc";

// 2. title color
const titre = document.getElementById("titre-principal");
titre.style.color = "#1a237e";

// 3. tous les paragraphes .para
const paras = document.getElementsByClassName("para");

// boucle classique
for (let i = 0; i < paras.length; i++) {
  paras[i].style.fontSize = "18px";
}





//exercice 2.3 class list
   const titre = document.getElementById("titre-principal");

// troisième paragraphe (emphase)
const emphasePara = document.querySelector(".para.emphase");

// 1. add class surligne
emphasePara.classList.add("surligne");

// 2. remove emphase
emphasePara.classList.remove("emphase");

// 3. check class sur premier paragraphe
const firstPara = document.querySelector(".para");
console.log(firstPara.classList.contains("surligne"));

// 4. toggle cache sur titre
titre.classList.toggle("cache");
titre.classList.toggle("cache");
   




// exercice 2.4 
  const bloc = document.querySelector("#bloc");

function cacherBloc() {
  bloc.style.display = "none";
}

function montrerBloc() {
  bloc.style.display = "block";
}

// events
document.getElementById("btn-cacher").addEventListener("click", cacherBloc);
document.getElementById("btn-afficher").addEventListener("click", montrerBloc);



//  exercice 3.1  create + oppend 


const zoneAjout = document.getElementById("zone-ajout");

// create p
const newP = document.createElement("p");

// text
newP.textContent = "Paragraphe ajoute dynamiquement";

// class
newP.classList.add("para");

// insert at end
zoneAjout.appendChild(newP);




// exercice 3.2 insert before


const container = document.getElementById("container");
const bloc = document.getElementById("bloc");

// create h2
const h2 = document.createElement("h2");
h2.textContent = "Section ajoutee";

// insert before bloc
container.insertBefore(h2, bloc);



//======exercice 3.3=====
// sélectionner premier .para sous bloc
const firstPara = document.querySelector("#bloc .para");

// supprimer
firstPara.remove();

// vérifier
const paras = document.querySelectorAll("#bloc .para");
console.log("Nombre de paragraphes restants :", paras.length);



//============exercice 3.4======
function genererListe(items) {
  const ul = document.createElement("ul");

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  document.getElementById("zone-ajout").appendChild(ul);
}

// test
genererListe(["Element 1", "Element 2", "Element 3", "Element 4"]);




//=======exercice 3.4===
function genererListe(items) {
  const ul = document.createElement("ul");

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  document.getElementById("zone-ajout").appendChild(ul);
}

// test
genererListe(["Element 1", "Element 2", "Element 3", "Element 4"]);


//========exercice 4.1 = click event===
const btn = document.getElementById("btn-action");

btn.addEventListener("click", function () {
  document.getElementById("titre-principal").textContent =
    "Bouton clique !";
});



//====exercice 4.2= compteur==
let compteur = 0;

const btn = document.getElementById("btn-action");

btn.addEventListener("click", function () {
  compteur++;

  btn.textContent = "Clique " + compteur + " fois";
});


//======exercice 4.3=DomCentetLoeded

document.addEventListener("DOMContentLoaded", function () {

  const btn = document.getElementById("btn-action");

  btn.addEventListener("click", function () {
    console.log("DOM prêt !");
  });

});

//=====exercice 4.4===
const btnAjouter = document.getElementById("btn-ajouter");
const input = document.getElementById("champ-texte");
const liste = document.getElementById("ma-liste");

btnAjouter.addEventListener("click", function () {
  const valeur = input.value;

  if (valeur !== "") {
    const li = document.createElement("li");
    li.textContent = valeur;

    liste.appendChild(li);

    // vider champ
    input.value = "";
  } else {
    console.log("Champ vide !");
  }
});