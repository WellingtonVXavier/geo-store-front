import {
  Component,
  OnInit,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import * as L from 'leaflet';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

import { LojaService } from '../../core/services/loja';
import { MapService } from '../../core/services/map';
import { NotificationService } from '../../core/services/notification';
import { GeocodingService } from '../../core/services/geocoding';

import { AnaliseLocalizacao } from '../../shared/interfaces/analise.interface';

@Component({
  selector: 'app-loja-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  templateUrl: './loja-form.html',
  styleUrl: './loja-form.scss'
})
export class LojaForm implements OnInit {

  form!: FormGroup;

  map!: L.Map;

  marker!: L.Marker;

  analise?: AnaliseLocalizacao;

  loading = false;

  loadingAnalise = false;

  isBrowser = false;

  constructor(
    private fb: FormBuilder,
    private lojaService: LojaService,
    private notificationService: NotificationService,
    private mapService: MapService,
    private geocodingService: GeocodingService,

    @Inject(PLATFORM_ID)
    private platformId: Object
  ) {
    this.isBrowser =
      isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {

    this.createForm();

    if (this.isBrowser) {

      setTimeout(() => {
        this.initializeMap();
      }, 100);
    }
  }

  createForm(): void {

    this.form = this.fb.group({

      nome: ['', Validators.required],

      endereco: ['', Validators.required]
    });
  }

  initializeMap(): void {

    this.map = L.map('map').setView(
      [-23.55052, -46.633308],
      12
    );

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: 'OpenStreetMap'
      }
    ).addTo(this.map);

    this.map.on('click', (e: any) => {

      const lat = e.latlng.lat;

      const lng = e.latlng.lng;

      this.setMarker(lat, lng);

      this.form.patchValue({
        latitude: lat,
        longitude: lng
      });
    });

    this.getCurrentLocation();
  }

  setMarker(
    lat: number,
    lng: number
  ): void {

    if (this.marker) {
      this.map.removeLayer(this.marker);
    }

    this.marker =
      L.marker([lat, lng])
        .addTo(this.map);
  }

  async getCurrentLocation(): Promise<void> {

    try {

      const position =
        await this.mapService
          .obterLocalizacaoAtual();

      const lat =
        position.coords.latitude;

      const lng =
        position.coords.longitude;

      this.map.setView([lat, lng], 14);

    } catch (error) {

      console.error(error);
    }
  }

  salvar(): void {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;
    }

    this.loading = true;

    console.log(
      'Payload enviado:',
      this.form.value 
    );

    this.lojaService
      .criarLoja(this.form.value)
      .subscribe({

        next: (response) => {

          console.log(
            'Loja criada:',
            response
          );

          this.loading = false;

          this.notificationService
            .sucesso(
              'Loja criada com sucesso'
            );

          this.form.reset();

          this.analise = undefined;

          if (this.marker) {
            this.map.removeLayer(this.marker);
          }
        },

        error: (error) => {

          console.error(error);

          this.loading = false;

          this.notificationService
            .erro(
              'Erro ao criar loja'
            );
        }
      });
  }

  buscarEndereco(): void {

    const endereco =
      this.form.get('endereco')?.value;

    if (!endereco) {

      this.notificationService
        .erro('Informe um endereço');

      return;
    }

    this.geocodingService
      .buscarEndereco(endereco)
      .subscribe({

        next: (response) => {

          console.log(
            'Geocoding:',
            response
          );

          if (!response.length) {

            this.notificationService
              .erro(
                'Endereço não encontrado'
              );

            return;
          }

          const result = response[0];

          const lat =
            Number(result.lat);

          const lon =
            Number(result.lon);

          this.form.patchValue({
            latitude: lat,
            longitude: lon
          });

          this.map.setView([lat, lon], 15);

          this.setMarker(lat, lon);

          this.notificationService
            .sucesso(
              'Endereço localizado'
            );
        },

        error: (error) => {

          console.error(error);

          this.notificationService
            .erro(
              'Erro ao localizar endereço'
            );
        }
      });
  }

  analisarRegiao(): void {

    const latitude =
      Number(this.form.value.latitude);

    const longitude =
      Number(this.form.value.longitude);

    if (!latitude || !longitude) {

      this.notificationService
        .erro(
          'Informe latitude e longitude'
        );

      return;
    }

    this.loadingAnalise = true;

    this.lojaService
      .analisarRegiao(
        latitude,
        longitude,
        Number(this.form.value.raioKm)
      )
      .subscribe({

        next: (response) => {

          console.log(
            'Análise IA:',
            response
          );

          this.analise = response;

          this.loadingAnalise = false;
        },

        error: (error) => {

          console.error(error);

          this.loadingAnalise = false;

          this.notificationService
            .erro(
              'Erro ao analisar região'
            );
        }
      });
  }
}