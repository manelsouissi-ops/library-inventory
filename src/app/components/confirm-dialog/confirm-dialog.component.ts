import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.css']
})
export class ConfirmDialogComponent {
  titre   = input<string>('Confirmer la suppression');
  message = input<string>('Êtes-vous sûr de vouloir supprimer ce livre ?');
  confirmed = output<void>();
  cancelled = output<void>();
}
