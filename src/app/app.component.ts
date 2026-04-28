import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { BookListComponent } from './components/book-list/book-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, BookListComponent],
  template: `
    <app-header />
    <main>
      <app-book-list />
    </main>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 80px);
      background: linear-gradient(160deg, #f9fffe 0%, #f1f8e9 100%);
    }
  `]
})
export class AppComponent {}
