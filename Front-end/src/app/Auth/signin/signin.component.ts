import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from '../../service/service.service';
import { User } from '../../models/user'; // 👈 adapte le chemin (interface fournie)
import { LoginRequest } from '../../models/login-request';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css'
})
export class SigninComponent {



 // ============ LOGIN ============
  loginData = {
    emailUser: '',
    passwordUser: ''
  };
  loginError: string = '';
  loginLoading: boolean = false;

  // ============ SIGN UP ============
  signupData: User = {
    nomUser: '',
    emailUser: '',
    numeroTelephone: '',
    passwordUser: ''
  };
  signupError: string = '';
  signupSuccess: string = '';
  signupLoading: boolean = false;

  constructor(
    private serviceService: ServiceService,
    private router: Router
  ) { }

  // ============ SUBMIT LOGIN ============
 // ============ SUBMIT LOGIN ============
onLogin(): void {
  this.loginError = '';

  if (!this.loginData.emailUser || !this.loginData.passwordUser) {
    this.loginError = 'Veuillez remplir tous les champs.';
    return;
  }

  this.loginLoading = true;

  const loginRequest: LoginRequest = {
    email: this.loginData.emailUser,
    password: this.loginData.passwordUser
  };

  this.serviceService.login(loginRequest).subscribe({
    next: (response) => {
      this.loginLoading = false;
      console.log('✅ Connecté, token reçu');

      // Stocke le token pour les prochaines requêtes
      localStorage.setItem('access_token', response.access_token);
      localStorage.setItem('refresh_token', response.refresh_token);

      this.router.navigate(['/home']); // adapte la route selon ton projet
    },
    error: (err) => {
      this.loginLoading = false;
      console.error(err);
      if (err.status === 401) {
        this.loginError = 'Email ou mot de passe incorrect.';
      } else {
        this.loginError = 'Erreur lors de la connexion.';
      }
    }
  });
}
    

  // ============ SUBMIT SIGN UP ============
  onSignup(): void {
    this.signupError = '';
    this.signupSuccess = '';

    if (!this.signupData.nomUser || !this.signupData.emailUser ||
        !this.signupData.numeroTelephone || !this.signupData.passwordUser) {
      this.signupError = 'Veuillez remplir tous les champs.';
      return;
    }

    this.signupLoading = true;

    this.serviceService.addUser(this.signupData).subscribe({
      next: () => {
        this.signupLoading = false;
        this.signupSuccess = 'Inscription réussie ! Vous pouvez vous connecter.';
        this.signupData = { nomUser: '', emailUser: '', numeroTelephone: '', passwordUser: '' };
      },
      error: (err) => {
        this.signupLoading = false;
        console.error(err);
        this.signupError = 'Erreur lors de l\'inscription.';
      }
    });
  }

  toggleSignupCard(): void {
    const checkbox = document.getElementById('reg-log') as HTMLInputElement;
    if (checkbox) {
      checkbox.checked = !checkbox.checked;
    }
  }
    toggleCard(): void {
    const checkbox = document.getElementById('reg-log') as HTMLInputElement;
    if (checkbox) {
      checkbox.checked = !checkbox.checked;
    }
  }

}
