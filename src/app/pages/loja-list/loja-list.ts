import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Loja } from '../../core/models/loja.model';
import { LojaService } from '../../core/services/loja';
import { NotificationService } from '../../core/services/notification';

@Component({
  selector: 'app-loja-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './loja-list.html',
  styleUrl: './loja-list.scss'
})
export class LojaList implements OnInit {

  displayedColumns: string[] = [
    'nome',
    'endereco',
    'latitude',
    'longitude',
    'acoes'
  ];

  lojas: Loja[] = [];

  loading = false;

  constructor(
    private lojaService: LojaService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {

    this.obterLojas();
  }

  obterLojas(): void {

    this.loading = true;

    this.lojaService
      .obterLojas()
      .subscribe({

        next: (response: any) => {

          console.log('RESPOSTA API =>', response);

          if (Array.isArray(response)) {

            this.lojas = response;
          }
          else if (response?.$values) {

            this.lojas = response.$values;
          }
          else {

            this.lojas = [];
          }

          console.log('LOJAS =>', this.lojas);

          this.loading = false;
        },

        error: (error) => {

          console.error('ERRO API =>', error);

          this.loading = false;

          this.notificationService
            .erro('Erro ao carregar lojas');
        }
      });
  }

  deletar(id: string): void {

    this.lojaService
      .deletarLoja(id)
      .subscribe({

        next: () => {

          this.notificationService
            .sucesso('Loja removida');

          this.obterLojas();
        },

        error: (error) => {

          console.error(error);

          this.notificationService
            .erro('Erro ao remover loja');
        }
      });
  }
}