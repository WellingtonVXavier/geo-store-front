import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';

import { Loja } from '../models/loja.model';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root'
})
export class LojaService {

  private api = `${environment.apiUrl}`;

  constructor(
    private http: HttpClient
  ) { }

  obterLojas(): Observable<Loja[]> {
    var res = this.http.get<Loja[]>(`${this.api}/Lojas`);
    console.log('Resposta da API:', res);
    return res;
  }

  obterPorId(id: string): Observable<Loja> {
    return this.http.get<Loja>(`${this.api}/${id}`);
  }

  criarLoja(dto: Loja): Observable<Loja> {
    var res = this.http.post<Loja>(`${this.api}/Lojas`, dto);
    console.log('criarLoja - Resposta da API:', res);
    return res;
  }

  atualizarLoja(id: string, dto: Loja): Observable<void> {
    return this.http.put<void>(`${this.api}/${id}`, dto);
  }

  deletarLoja(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  analisarRegiao(
    latitude: number,
    longitude: number,
    raioKm: number
  ): Observable<any> {

    return this.http.get(
      `${this.api}/analisar`,
      {
        params: {
          latitude: latitude.toString(),
          longitude: longitude.toString(),
          raioKm: raioKm.toString()
        }
      }
    );
  }
}