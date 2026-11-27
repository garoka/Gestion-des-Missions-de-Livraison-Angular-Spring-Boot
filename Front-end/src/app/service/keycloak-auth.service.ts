import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class KeycloakAuthService {
  constructor(private keycloakService: KeycloakService) {}

  async login(): Promise<void> {
    await this.keycloakService.login({
      redirectUri: window.location.origin
    })
  }

  async logout(): Promise<void> {
    await this.keycloakService.logout(window.location.origin);
  }

  async getProfile(): Promise<KeycloakProfile> {
    return await this.keycloakService.loadUserProfile();
  }

  getToken(): string {
    try {
      return this.keycloakService.getKeycloakInstance().token || '';
    } catch {
      return '';
    }
  }

  isLoggedIn(): boolean {
    return this.keycloakService.isLoggedIn();
  }

  getUserRoles(): string[] {
    return this.keycloakService.getUserRoles();
  }

  getRealmRoles(): string[] {
    try {
      const token = this.keycloakService.getKeycloakInstance().tokenParsed;
      return token?.realm_access?.roles || [];
    } catch {
      return [];
    }
  }

  hasRole(role: string): boolean {
    return this.keycloakService.isUserInRole(role);
  }

  getUsername(): string {
    try {
      return this.keycloakService.getUsername();
    } catch {
      return 'User';
    }
  }
}
