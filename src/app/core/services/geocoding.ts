import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeocodingService {

  private api =
    'https://nominatim.openstreetmap.org/search';

  constructor(
    private http: HttpClient
  ) { }

  buscarEndereco(endereco: string): Observable<any> {

    const params = {
      q: endereco,
      format: 'json',
      limit: 1
    };

    return this.http.get(this.api, { params });
  }
}