import { Injectable, inject } from '@angular/core';

import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private snackBar = inject(MatSnackBar);

  sucesso(message: string): void {

    this.snackBar.open(message, 'Fechar', {
      duration: 3000
    });
  }

  erro(message: string): void {

    this.snackBar.open(message, 'Fechar', {
      duration: 4000
    });
  }

  aviso(message: string): void {

    this.snackBar.open(message, 'Fechar', {
      duration: 3500
    });
  }
}