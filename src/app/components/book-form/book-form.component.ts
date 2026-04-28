import { Component, inject, signal, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css']
})
export class BookFormComponent {
  private fb      = inject(FormBuilder);
  bookService     = inject(BookService);

  editBook  = input<Book | null>(null);
  cancelled = output<void>();
  saved     = output<void>();

  isSubmitting = signal(false);
  showPretField = signal(false);

  form = this.fb.group({
    titre:            ['', [Validators.required, Validators.minLength(2)]],
    auteur:           ['', [Validators.required, Validators.minLength(2)]],
    isbn:             ['', [Validators.required, Validators.pattern(/^[\d-]{10,17}$/)]],
    etat:             ['neuf', Validators.required],
    statut:           ['disponible', Validators.required],
    possesseurActuel: ['']
  });

  ngOnInit() {
    const b = this.editBook();
    if (b) {
      this.form.patchValue(b as any);
      this.showPretField.set(b.statut === 'prêté');
    }

    this.form.get('statut')!.valueChanges.subscribe(val => {
      this.showPretField.set(val === 'prêté');
      if (val !== 'prêté') this.form.get('possesseurActuel')!.setValue('');
    });
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting.set(true);
    const val = this.form.value as any;

    try {
      const b = this.editBook();
      if (b?.id) {
        await this.bookService.updateBook(b.id, val);
      } else {
        await this.bookService.addBook(val);
      }
      this.form.reset({ etat: 'neuf', statut: 'disponible' });
      this.saved.emit();
    } catch (e) {
      console.error(e);
    } finally {
      this.isSubmitting.set(false);
    }
  }

  onCancel() { this.cancelled.emit(); }

  get f() { return this.form.controls; }
}
