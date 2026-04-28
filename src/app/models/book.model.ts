export type BookCondition = 'neuf' | 'bon' | 'usé' | 'très usé';
export type BookStatus = 'disponible' | 'prêté';

export interface Book {
  id?: string;
  titre: string;
  auteur: string;
  isbn: string;
  etat: BookCondition;
  statut: BookStatus;
  possesseurActuel?: string;        // Nom de l'emprunteur si prêté
  datePret?: any;                   // Timestamp Firebase
  dateAjout: any;                   // Timestamp Firebase
  favori: boolean;
}
