import { Injectable } from '@angular/core';

interface TokenPayload {
  userId: number;
  roles: string[];
  exp?: number;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  setToken(token: string){
    localStorage.setItem('authToken', token);
  }

  getToken(): string | null{
    return localStorage.getItem('authToken');
  }

  getUserId(): number | null {
    return this.getPayload()?.userId ?? null;
  }

  getRoles(): string[] {
    return this.getPayload()?.roles ?? [];
  }

  logout() {
    localStorage.removeItem('authToken');
  }

  isTokenExpired(token: string): boolean {
    const payload = this.decodeToken(token);
    return !payload?.exp || payload.exp * 1000 < Date.now();
  }

  private getPayload(): TokenPayload | null {
    const token = this.getToken();
    return token ? this.decodeToken(token) : null;
  }

  private decodeToken(token: string): TokenPayload | null {
    try {
      const encodedPayload = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');
      return JSON.parse(atob(encodedPayload)) as TokenPayload;
    } catch {
      return null;
    }
  }
}