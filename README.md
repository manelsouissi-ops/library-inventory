# 📚 Bibliothèque Personnelle — Angular + Firebase

Application de gestion d'inventaire de livres en temps réel.

## 🚀 Installation

### 1. Installer les dépendances
```bash
npm install
```

### 2. Vérifier la config Firebase
Le fichier `src/environments/environment.ts` contient déjà votre config Firebase.
Vérifiez qu'elle correspond bien à votre projet.

### 3. Lancer l'application
```bash
ng serve
```
Ouvrez http://localhost:4200

---

## 🗂️ Architecture du projet

```
src/
├── app/
│   ├── models/
│   │   └── book.model.ts          # Interface TypeScript Book
│   ├── services/
│   │   └── book.service.ts        # CRUD Firestore + Signals
│   └── components/
│       ├── header/                # En-tête + statistiques
│       ├── book-list/             # Liste + filtres + recherche
│       ├── book-card/             # Carte livre individuelle
│       ├── book-form/             # Formulaire ajout/édition
│       └── confirm-dialog/        # Dialogue confirmation suppression
├── environments/
│   └── environment.ts             # ⚠️ Config Firebase ici
└── styles.css                     # Styles globaux
```

## ✅ Fonctionnalités

| Fonction           | Description                                           |
|--------------------|-------------------------------------------------------|
| ➕ Ajouter         | Formulaire validé (titre, auteur, ISBN, état, statut) |
| 📋 Lister          | Temps réel Firestore via collectionData               |
| ✏️ Modifier        | Mode édition de tous les champs                       |
| 📤 Prêter/Retourner| Toggle statut + nom de l'emprunteur                   |
| ⭐ Favoris         | Marquer/démarquer un livre favori                     |
| 🗑️ Supprimer       | Avec dialogue de confirmation                         |
| 🔍 Recherche       | Par titre, auteur ou ISBN                             |
| 🎛️ Filtres         | Tous / Disponibles / Prêtés / Favoris                 |

## 🟢 Collection Firestore : `livres`

```typescript
{
  id?: string;
  titre: string;
  auteur: string;
  isbn: string;
  etat: 'neuf' | 'bon' | 'usé' | 'très usé';
  statut: 'disponible' | 'prêté';
  possesseurActuel?: string;
  datePret?: Timestamp;
  dateAjout: Timestamp;
  favori: boolean;
}
```

## 🔥 Règles Firestore (développement)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
