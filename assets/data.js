const WHATSAPP = "221771281992";

// PRODUITS FICTIFS : remplacez-les par les vôtres.
// ancien = prix avant promotion ; image = "images/nom.jpg" (sinon l'icône s'affiche).
const PRODUITS = [
  { id: 1, nom: "PC portable Bureautique 14\"", categorie: "Ordinateurs", icone: "💻", prix: 250000, ancien: 280000, stock: 5, description: "Pour la bureautique et les études.", specs: ["Processeur i5", "RAM 8 Go", "SSD 256 Go"] },
  { id: 2, nom: "PC de bureau complet", categorie: "Ordinateurs", icone: "🖥️", prix: 220000, stock: 3, description: "Unité centrale, écran, clavier et souris.", specs: ["Processeur i3", "RAM 8 Go", "Écran 22 pouces"] },
  { id: 3, nom: "Écran 24 pouces", categorie: "Périphériques", icone: "🖥️", prix: 75000, stock: 8, description: "Écran Full HD.", specs: ["1920 x 1080", "HDMI"] },
  { id: 4, nom: "Imprimante multifonction", categorie: "Périphériques", icone: "🖨️", prix: 85000, ancien: 95000, stock: 0, description: "Impression, copie et numérisation.", specs: ["Wi-Fi", "Format A4"] },
  { id: 5, nom: "Clavier et souris sans fil", categorie: "Accessoires", icone: "⌨️", prix: 12000, stock: 20, description: "Ensemble sans fil.", specs: ["Récepteur USB", "Disposition AZERTY"] },
  { id: 6, nom: "Casque avec micro", categorie: "Accessoires", icone: "🎧", prix: 10000, stock: 15, description: "Pour les cours et réunions en ligne.", specs: ["Prise USB"] },
  { id: 7, nom: "Clé USB 64 Go", categorie: "Stockage", icone: "💾", prix: 5000, ancien: 6500, stock: 40, description: "Stockage portable.", specs: ["USB 3.0", "64 Go"] },
  { id: 8, nom: "Disque dur externe 1 To", categorie: "Stockage", icone: "🗄️", prix: 40000, stock: 6, description: "Sauvegarde de vos fichiers.", specs: ["USB 3.0", "1 To"] },
  { id: 9, nom: "Routeur Wi-Fi", categorie: "Réseau", icone: "📶", prix: 22000, stock: 10, description: "Réseau pour la maison ou le bureau.", specs: ["Double bande", "4 ports"] }
];

// Ajoutez ici uniquement de vrais avis, avec l'accord du client : { nom, note (1 à 5), texte }
const AVIS = [];
