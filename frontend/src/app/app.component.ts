import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from './notification.service';
import { HttpClient } from '@angular/common/http';
import { AircraftStatus, ConnectionStatus } from './models/notification.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit, OnDestroy {
  private notificationService = inject(NotificationService);
  private http = inject(HttpClient);

  protected ConnectionStatus = ConnectionStatus;
  protected AircraftStatus = AircraftStatus;
  
  notification = this.notificationService.notification;
  connectionStatus = this.notificationService.connectionStatus;
  
  protected readonly tabId = `Tab-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

  ngOnInit(): void {
    this.notificationService.connect('http://localhost:3000/events');
  }

  ngOnDestroy(): void {
    this.notificationService.disconnect();
  }

  changeStatus(): void {
    this.http.post('http://localhost:3000/change', { 
      triggeredBy: this.tabId
    }).subscribe({
      next: () => console.log('✅ Status change triggered'),
      error: (err) => console.error('❌ Failed to change status:', err)
    });
  }
}
