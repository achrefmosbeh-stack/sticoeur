# sticoeur 🇹🇳 | Boutique en Ligne de Stickers Vinyle

> **sticoeur** est la marque tunisienne de stickers vinyle premium, pop culture, memes darja, dev & gaming.
> *"Colle ton style partout !"*

---

## 🌟 Fonctionnalités Incluses

### 🛒 Expérience E-Commerce Tunisienne
1. **Catalogue de Stickers Stylés** :
   - 🇹🇳 **100% Tounsi** (*Chbik Tchouf, Taxi Jaune 9attous, Harissa Power, Haw Jay, Kousksi Vibe*)
   - ⚡ **Tech & Dev** (*404 Brain Not Found, Git Push --force, CSS is Awesome, Linux Tux Cyberpunk*)
   - 🎮 **Anime & Gaming** (*Luffy Gear 5 Sun God, Goku Ultra Instinct*)
   - 🎨 **Aesthetic & Art** (*Sidi Bou Saïd Retro, Chill Matcha*)
   - 📦 **Packs Promo** (*Pack Tounsi 10 stickers, Pack Dev 12 stickers*)
2. **Finitions Vinyle Étanche (Waterproof)** :
   - Holographique étincelant ✨
   - Mat soft-touch
   - Brillant glacé
3. **Simulateur Visuel Interactif (Laptop Mockup)** :
   - Glissez et collez les stickers virtuellement sur un MacBook (Space Gray, Midnight, Silver) pour voir le rendu avant d'acheter !
4. **Checkout Adapté au Marché Tunisien** :
   - Prix en **Dinars Tunisiens (DT)**
   - Sélecteur des **24 gouvernorats tunisiens** (Tunis, Sousse, Sfax, Nabeul, Bizerte...)
   - Frais de livraison : **7 DT flat** (ou **GRATUITE** dès 50 DT d'achats)
   - Double option de validation :
     - 💵 **Paiement Cash à la livraison (COD)** avec génération d'identifiant de commande
     - 💬 **Commande directe en 1-Clic via WhatsApp** avec panier pré-rempli

---

### ⚙️ Espace Administrateur Live (`/admin`)
- Accessible via le bouton **"Admin"** dans la barre de navigation.
- **KPIs en temps réel** : Chiffre d'affaires total en DT, total des commandes, commandes en cours, alertes stock faible.
- **Gestion des Commandes** :
  - Suivi des statuts : *Nouvelle Commande*, *En préparation*, *Expédiée*, *Livrée & Payée*, *Annulée*.
  - Bouton direct **"WhatsApp"** pour contacter chaque client en 1 clic.
- **Gestion du Catalogue & Stock (CRUD)** :
  - Ajouter un nouveau sticker avec titre, catégorie, prix, stock, finition et badge.
  - Modifier le stock ou supprimer un produit.
- **Gestion des Devis Sur-Mesure** :
  - Consulter les demandes de clubs étudiants (INSAT, ESPRIT...) ou entreprises.

---

## 🚀 Démarrage Rapide

### Prérequis
- Node.js (v20+)

### Lancement du Serveur

```bash
# Aller dans le dossier du projet
cd C:\Users\Achref\.gemini\antigravity\scratch\sticoeur

# Lancer l'application complète (Serveur Express + Frontend unifié)
npm start
```

- **Application Principale** : [http://localhost:5000](http://localhost:5000)
- **Serveur de Dev Frontend (avec rechargement à chaud Vite)** : [http://localhost:3000](http://localhost:3000)
- **API Backend** : [http://localhost:5000/api/products](http://localhost:5000/api/products)

---

## 📁 Structure du Projet

```
sticoeur/
├── client/                     # Frontend React (Vite + Tailwind CSS)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation, recherche et bandeau livraison Tunisie
│   │   │   ├── Hero.jsx        # Accroche, badges waterproof et pack promo
│   │   │   ├── StickerArt.jsx  # Rendu vectoriel SVG die-cut des stickers
│   │   │   ├── LaptopMockup.jsx# Simulateur interactif de stickers sur PC
│   │   │   ├── ProductCard.jsx # Carte produit avec effet holographique
│   │   │   ├── ProductCatalog.jsx # Filtres par catégories, finitions et tri
│   │   │   ├── CartDrawer.jsx  # Panier glissant avec jauge livraison gratuite
│   │   │   ├── CheckoutModal.jsx # Checkout Tunisie (24 gouvernorats + WhatsApp)
│   │   │   ├── AdminDashboard.jsx# Gestion commandes, stocks et devis
│   │   │   ├── CustomStickersForm.jsx # Devis sur-mesure pour clubs & startups
│   │   │   └── Footer.jsx      # Histoire de la marque & garanties locales
│   │   ├── data/
│   │   │   └── governorates.js # Les 24 gouvernorats tunisiens
│   │   ├── App.jsx             # Logique centrale & synchronisation
│   │   └── index.css           # Styles Tailwind & animations néon
│   └── package.json
├── server/                     # Backend API Express
│   ├── data/
│   │   ├── products.json       # Catalogue des stickers persisté
│   │   ├── orders.json         # Historique des commandes
│   │   └── custom_requests.json# Demandes de devis personnalisés
│   ├── index.js                # Endpoints API REST (produits, commandes, stats)
│   └── package.json
└── package.json                # Scripts racine
```

---

*Fait avec ❤️ en Tunisie par l'équipe sticoeur 🇹🇳*
