import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'token';

  constructor() { }

  salvarToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  obterToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  usuarioLogado(): boolean {
    return !!this.obterToken();
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }
}