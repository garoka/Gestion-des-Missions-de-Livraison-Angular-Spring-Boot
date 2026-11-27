import { Component } from '@angular/core';

interface NavNotification {
  title: string;
  message: string;
  time: string;
  read: boolean;
}

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  logoPath = 'assets/image/Logo.png';
  notificationsOpen = false;
  notifications: NavNotification[] = [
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

  get unreadNotificationsCount(): number {
    return this.notifications.filter(notification => !notification.read).length;
  }

  toggleNotifications(): void {
    this.notificationsOpen = !this.notificationsOpen;
  }

  markNotificationsAsRead(): void {
    this.notifications = this.notifications.map(notification => ({
      ...notification,
      read: true
    }));
  }
  
  markNotificationAsRead(notification: NavNotification): void {
    notification.read = true;
  }

}
