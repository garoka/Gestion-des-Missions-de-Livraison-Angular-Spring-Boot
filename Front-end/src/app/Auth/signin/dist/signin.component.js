"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SigninComponent = void 0;
var core_1 = require("@angular/core");
var SigninComponent = /** @class */ (function () {
    function SigninComponent(serviceService, router) {
        this.serviceService = serviceService;
        this.router = router;
        // ============ LOGIN ============
        this.loginData = {
            emailUser: '',
            passwordUser: ''
        };
        this.loginError = '';
        this.loginLoading = false;
        // ============ SIGN UP ============
        this.signupData = {
            nomUser: '',
            emailUser: '',
            numeroTelephone: '',
            passwordUser: ''
        };
        this.signupError = '';
        this.signupSuccess = '';
        this.signupLoading = false;
    }
    // ============ SUBMIT LOGIN ============
    // ============ SUBMIT LOGIN ============
    SigninComponent.prototype.onLogin = function () {
        var _this = this;
        this.loginError = '';
        if (!this.loginData.emailUser || !this.loginData.passwordUser) {
            this.loginError = 'Veuillez remplir tous les champs.';
            return;
        }
        this.loginLoading = true;
        var loginRequest = {
            email: this.loginData.emailUser,
            password: this.loginData.passwordUser
        };
        this.serviceService.login(loginRequest).subscribe({
            next: function (response) {
                _this.loginLoading = false;
                console.log('✅ Connecté, token reçu');
                // Stocke le token pour les prochaines requêtes
                localStorage.setItem('access_token', response.access_token);
                localStorage.setItem('refresh_token', response.refresh_token);
                _this.router.navigate(['/home']); // adapte la route selon ton projet
            },
            error: function (err) {
                _this.loginLoading = false;
                console.error(err);
                if (err.status === 401) {
                    _this.loginError = 'Email ou mot de passe incorrect.';
                }
                else {
                    _this.loginError = 'Erreur lors de la connexion.';
                }
            }
        });
    };
    // ============ SUBMIT SIGN UP ============
    SigninComponent.prototype.onSignup = function () {
        var _this = this;
        this.signupError = '';
        this.signupSuccess = '';
        if (!this.signupData.nomUser || !this.signupData.emailUser ||
            !this.signupData.numeroTelephone || !this.signupData.passwordUser) {
            this.signupError = 'Veuillez remplir tous les champs.';
            return;
        }
        this.signupLoading = true;
        this.serviceService.addUser(this.signupData).subscribe({
            next: function () {
                _this.signupLoading = false;
                _this.signupSuccess = 'Inscription réussie ! Vous pouvez vous connecter.';
                _this.signupData = { nomUser: '', emailUser: '', numeroTelephone: '', passwordUser: '' };
            },
            error: function (err) {
                _this.signupLoading = false;
                console.error(err);
                _this.signupError = 'Erreur lors de l\'inscription.';
            }
        });
    };
    SigninComponent.prototype.toggleSignupCard = function () {
        var checkbox = document.getElementById('reg-log');
        if (checkbox) {
            checkbox.checked = !checkbox.checked;
        }
    };
    SigninComponent.prototype.toggleCard = function () {
        var checkbox = document.getElementById('reg-log');
        if (checkbox) {
            checkbox.checked = !checkbox.checked;
        }
    };
    SigninComponent = __decorate([
        core_1.Component({
            selector: 'app-signin',
            templateUrl: './signin.component.html',
            styleUrl: './signin.component.css'
        })
    ], SigninComponent);
    return SigninComponent;
}());
exports.SigninComponent = SigninComponent;
