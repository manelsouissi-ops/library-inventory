import { Injectable, signal, computed, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Book } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private firestore = inject(Firestore);
  private collectionRef = collection(this.firestore, 'livres');

  // ── Signals ──────────────────────────────────────────────
  books          = signal<Book[]>([]);
  isLoading      = signal<boolean>(false);
  searchTerm     = signal<string>('');
  filterStatus   = signal<'tous' | 'disponible' | 'prêté'>('tous');
  filterFavori   = signal<boolean>(false);

  // ── Computed : liste filtrée réactive ────────────────────
  filteredBooks = computed(() => {
    let result = this.books();
    const search = this.searchTerm().toLowerCase().trim();

    if (search) {
      result = result.filter(b =>
        b.titre.toLowerCase().includes(search) ||
        b.auteur.toLowerCase().includes(search) ||
        b.isbn.toLowerCase().includes(search)
      );
    }

    if (this.filterStatus() !== 'tous') {
      result = result.filter(b => b.statut === this.filterStatus());
    }

    if (this.filterFavori()) {
      result = result.filter(b => b.favori);
    }

    return result;
  });

  stats = computed(() => ({
    total:       this.books().length,
    disponibles: this.books().filter(b => b.statut === 'disponible').length,
    pretes:      this.books().filter(b => b.statut === 'prêté').length,
    favoris:     this.books().filter(b => b.favori).length,
  }));

  // ── READ : flux temps réel ───────────────────────────────
  loadBooks(): Observable<Book[]> {
    this.isLoading.set(true);
    const q = query(this.collectionRef, orderBy('dateAjout', 'desc'));
    return (collectionData(q, { idField: 'id' }) as Observable<Book[]>).pipe(
      tap(books => {
        this.books.set(books);
        this.isLoading.set(false);
      })
    );
  }

  // ── CREATE ───────────────────────────────────────────────
  addBook(data: Omit<Book, 'id' | 'dateAjout' | 'favori'>): Promise<void> {
    const book: Omit<Book, 'id'> = {
      ...data,
      favori: false,
      dateAjout: serverTimestamp()
    };
    return addDoc(this.collectionRef, book).then(() => {});
  }

  // ── UPDATE statut prêt ───────────────────────────────────
  togglePret(book: Book, possesseur?: string): Promise<void> {
    const ref = doc(this.firestore, 'livres', book.id!);
    if (book.statut === 'disponible') {
      return updateDoc(ref, {
        statut: 'prêté',
        possesseurActuel: possesseur || '',
        datePret: serverTimestamp()
      });
    } else {
      return updateDoc(ref, {
        statut: 'disponible',
        possesseurActuel: '',
        datePret: null
      });
    }
  }

  // ── UPDATE favori ────────────────────────────────────────
  toggleFavori(book: Book): Promise<void> {
    const ref = doc(this.firestore, 'livres', book.id!);
    return updateDoc(ref, { favori: !book.favori });
  }

  // ── UPDATE complet (mode édition) ────────────────────────
  updateBook(id: string, data: Partial<Book>): Promise<void> {
    const ref = doc(this.firestore, 'livres', id);
    return updateDoc(ref, { ...data });
  }

  // ── DELETE ───────────────────────────────────────────────
  deleteBook(id: string): Promise<void> {
    const ref = doc(this.firestore, 'livres', id);
    return deleteDoc(ref);
  }
}
