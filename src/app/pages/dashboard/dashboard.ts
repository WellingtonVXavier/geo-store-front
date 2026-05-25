import {
  AfterViewInit,
  Component
} from '@angular/core';

let L: any;

@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [],

  templateUrl: './dashboard.html',

  styleUrls: ['./dashboard.scss']
})
export class Dashboard
implements AfterViewInit {

  private map: any;

  async ngAfterViewInit(): Promise<void> {

    if (typeof window === 'undefined') {
      return;
    }

    const leaflet =
      await import('leaflet');

    L = leaflet;

    this.initializeMap();
  }

  private initializeMap(): void {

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

    L.marker(
      [-23.55052, -46.633308]
    )
      .addTo(this.map)
      .bindPopup('São Paulo')
      .openPopup();
  }
}