"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.NavComponent = void 0;
var core_1 = require("@angular/core");
var NavComponent = /** @class */ (function () {
    function NavComponent() {
        this.logoPath = 'assets/image/Logo.png';
        this.notificationsOpen = false;
        this.notifications = [
            {
                title: 'Nouvelle mission',
                message: 'Une mission est en attente de traitement.',
                time: 'Il y a 10 min',
                read: false
            },
            {
                title: 'Mise a jour chauffeur',
                message: 'Les informations d’un chauffeur ont ete mises a jour.',
                time: 'Il y a 1 h',
                read: false
            }
        ];
    }
    Object.defineProperty(NavComponent.prototype, "unreadNotificationsCount", {
        get: function () {
            return this.notifications.filter(function (notification) { return !notification.read; }).length;
        },
        enumerable: false,
        configurable: true
    });
    NavComponent.prototype.toggleNotifications = function () {
        this.notificationsOpen = !this.notificationsOpen;
    };
    NavComponent.prototype.markNotificationsAsRead = function () {
        this.notifications = this.notifications.map(function (notification) { return (__assign(__assign({}, notification), { read: true })); });
    };
    NavComponent.prototype.markNotificationAsRead = function (notification) {
        notification.read = true;
    };
    NavComponent = __decorate([
        core_1.Component({
            selector: 'app-nav',
            templateUrl: './nav.component.html',
            styleUrl: './nav.component.css'
        })
    ], NavComponent);
    return NavComponent;
}());
exports.NavComponent = NavComponent;
