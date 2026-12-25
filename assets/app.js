const $ = (s) => document.querySelector(s);
const fcfa = (n) => n.toLocaleString("fr-FR") + " FCFA";
const trouver = (id) => PRODUITS.find((p) => p.id === Number(id));
const wa = (texte) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`;
const sansAccents = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Panier : { idProduit: quantité }, conservé dans le navigateur
let panier = {};
try {
  const lu = JSON.parse(localStorage.getItem("panier")) || {};
  for (const [id, q] of Object.entries(lu)) {
    const p = trouver(id);
    if (p && p.stock > 0 && q > 0) panier[id] = Math.min(Math.floor(q), p.stock);
  }
} catch (e) {}

const visuel = (p) => p.image ? `<img src="${p.image}" alt="${p.nom.replace(/"/g, "&quot;")}" loading="lazy">` : `<span class="icone" aria-hidden="true">${p.icone}</span>`;
const prix = (p) => `<p class="prix">${fcfa(p.prix)} ${p.ancien ? `<del>${fcfa(p.ancien)}</del>` : ""}</p>`;
const etat = (p) => p.stock > 0 ? `<small>En stock (${p.stock})</small>` : `<small class="rupture">Rupture de stock</small>`;
const boutonAjout = (p) => `<button class="btn" data-ajout="${p.id}" ${p.stock ? "" : "disabled"}>Ajouter au panier</button>`;
const carte = (p) => `<article class="carte">${visuel(p)}<small>${p.categorie}</small><h3>${p.nom}</h3>${prix(p)}${etat(p)}
  <div class="actions"><button data-fiche="${p.id}">Détails</button>${boutonAjout(p)}</div></article>`;

function catalogue() {
  const q = sansAccents($("#recherche").value.trim());
  const cat = $("#categorie").value;
  const tri = $("#tri").value;
  const liste = PRODUITS.filter((p) =>
    (!cat || p.categorie === cat) &&
    (!$("#dispo").checked || p.stock > 0) &&
    sansAccents(`${p.nom} ${p.description} ${p.specs.join(" ")}`).includes(q));
  if (tri) liste.sort((a, b) => (tri === "asc" ? a.prix - b.prix : b.prix - a.prix));
  $("#liste").innerHTML = liste.map(carte).join("") || "<p>Aucun produit trouvé.</p>";
}

function afficherPanier() {
  const lignes = Object.entries(panier).map(([id, q]) => ({ p: trouver(id), q }));
  $("#nb").textContent = lignes.reduce((s, l) => s + l.q, 0);
  $("#total").textContent = fcfa(lignes.reduce((s, l) => s + l.p.prix * l.q, 0));
  $("#lignes").innerHTML = lignes.map(({ p, q }) => `<li><span>${p.nom}<br><small>${fcfa(p.prix * q)}</small></span>
    <span><button data-moins="${p.id}" aria-label="Diminuer">−</button> ${q} <button data-ajout="${p.id}" aria-label="Augmenter">+</button></span></li>`).join("")
    || "<li>Votre panier est vide.</li>";
  $("#commande").hidden = !lignes.length;
  try { localStorage.setItem("panier", JSON.stringify(panier)); } catch (e) {}
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const { ajout, moins, fiche } = b.dataset;
  if (ajout) {
    panier[ajout] = Math.min((panier[ajout] || 0) + 1, trouver(ajout).stock);
    afficherPanier();
  } else if (moins) {
    if (--panier[moins] <= 0) delete panier[moins];
    afficherPanier();
  } else if (fiche) {
    const p = trouver(fiche);
    $("#fiche-contenu").innerHTML = `${visuel(p)}<h2>${p.nom}</h2><p>${p.description}</p>
      <ul>${p.specs.map((s) => `<li>${s}</li>`).join("")}</ul>${prix(p)}${etat(p)}<br>${boutonAjout(p)}`;
    $("#fiche").showModal();
  } else if (b.id === "ouvrir-panier") {
    $("#panier").showModal();
  } else if (b.classList.contains("fermer")) {
    b.closest("dialog").close();
  }
});

$("#commande").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  let total = 0;
  const articles = Object.entries(panier).map(([id, q]) => {
    const p = trouver(id);
    total += p.prix * q;
    return `- ${q} x ${p.nom} : ${fcfa(p.prix * q)}`;
  });
  const texte = ["Bonjour Diarra Tech Store, je souhaite commander :", ...articles,
    `Total : ${fcfa(total)}`, `Nom : ${f.get("nom")}`, `Téléphone : ${f.get("tel")}`,
    `Adresse : ${f.get("adresse")}`, f.get("note") ? `Remarque : ${f.get("note")}` : ""].filter(Boolean).join("\n");
  window.open(wa(texte), "_blank", "noopener");
});

[...new Set(PRODUITS.map((p) => p.categorie))].reduce((s, c) => (s.add(new Option(c, c)), s), $("#categorie"));
$("#categorie").prepend(new Option("Toutes les catégories", ""));
$("#categorie").value = "";
["#recherche", "#categorie", "#tri", "#dispo"].forEach((s) => $(s).addEventListener("input", catalogue));

const promos = PRODUITS.filter((p) => p.ancien);
$("#liste-promos").innerHTML = promos.map(carte).join("");
$("#promos").hidden = !promos.length;

AVIS.forEach((a) => {
  const el = document.createElement("blockquote");
  el.className = "carte";
  el.textContent = `${"★".repeat(a.note)} ${a.texte} (${a.nom})`;
  $("#liste-avis").append(el);
});
if (!AVIS.length) $("#liste-avis").textContent = "Soyez le premier à donner votre avis.";
$("#donner-avis").href = wa("Bonjour, voici mon avis sur Diarra Tech Store : ");

catalogue();
afficherPanier();
