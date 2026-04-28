import { Component, inject, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.css']
})
export class BookCardComponent {
  bookService = inject(BookService);

  book       = input.required<Book>();
  onEdit     = output<Book>();
  onDelete   = output<Book>();

  showPretInput = signal(false);
  pretNom       = signal('');
  isLoading     = signal(false);

  async toggleFavori() {
    await this.bookService.toggleFavori(this.book());
  }

  async togglePret() {
    const b = this.book();
    if (b.statut === 'prêté') {
      this.isLoading.set(true);
      await this.bookService.togglePret(b);
      this.isLoading.set(false);
    } else {
      this.showPretInput.set(!this.showPretInput());
    }
  }

  async confirmerPret() {
    if (!this.pretNom().trim()) return;
    this.isLoading.set(true);
    await this.bookService.togglePret(this.book(), this.pretNom());
    this.showPretInput.set(false);
    this.pretNom.set('');
    this.isLoading.set(false);
  }

  etatLabel(etat: string): string {
    const map: any = { neuf: '✨ Neuf', bon: '👍 Bon', 'usé': '📖 Usé', 'très usé': '📕 Très usé' };
    return map[etat] ?? etat;
  }

  etatClass(etat: string): string {
    const map: any = { neuf: 'badge--neuf', bon: 'badge--bon', 'usé': 'badge--use', 'très usé': 'badge--tresuse' };
    return map[etat] ?? '';
  }
}
