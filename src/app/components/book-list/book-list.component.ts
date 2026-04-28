import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFormComponent } from '../book-form/book-form.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BookCardComponent, BookFormComponent, ConfirmDialogComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit, OnDestroy {
  bookService = inject(BookService);

  showForm      = signal(false);
  editingBook   = signal<Book | null>(null);
  deletingBook  = signal<Book | null>(null);

  private sub!: Subscription;

  ngOnInit() {
    this.sub = this.bookService.loadBooks().subscribe();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  openAdd()          { this.editingBook.set(null); this.showForm.set(true); }
  openEdit(b: Book)  { this.editingBook.set(b);    this.showForm.set(true); }
  closeForm()        { this.showForm.set(false); this.editingBook.set(null); }

  askDelete(b: Book) { this.deletingBook.set(b); }

  async confirmDelete() {
    const b = this.deletingBook();
    if (b?.id) await this.bookService.deleteBook(b.id);
    this.deletingBook.set(null);
  }

  setSearch(v: string)       { this.bookService.searchTerm.set(v); }
  setFilter(v: any)          { this.bookService.filterStatus.set(v); }
  toggleFilterFavori()       { this.bookService.filterFavori.update(f => !f); }
}
