import { Token } from './token';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  setToken(token: string) {
    localStorage.setItem('authToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  logout() {
    localStorage.removeItem('authToken');
  }

  isTokenExpired(token: string): boolean {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp * 1000 < Date.now();
      } catch {
        return true;
      }
  }

  getClaims(): Token | null {
    const token = this.getToken();
    if(!token) return null;
    try{
      const payloadPart = token.split('.')[1];
      if(!payloadPart) return null;
      const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/');
      const json = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
      return JSON.parse(json) as Token;
    }catch{
      return null;
    }
  }

  hasRole(role: string): boolean {
    const claims: Token | null = this.getClaims();
    if(!claims) return false;
    if(claims.exp * 1000 <= Date.now()) return false;
    return claims.roles.includes(role);
  }
}