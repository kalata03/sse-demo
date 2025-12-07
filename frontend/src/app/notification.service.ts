import { Injectable, signal } from '@angular/core';
import { Observable, shareReplay, BehaviorSubject } from 'rxjs';
import { Notification, ConnectionStatus, SseConnectionState } from './models/notification.model';

/**
 * Service for managing Server-Sent Events (SSE) connections
 * Provides real-time event streaming from the backend with connection status tracking
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  connectionStatus = signal<SseConnectionState>({
    status: ConnectionStatus.DISCONNECTED
  });

  notification = signal<Notification | null>(null);

  private eventSource?: EventSource | null = null;

  /**
   * Connect to SSE endpoint and update signals
   */
  connect(url: string): void {
    // Close existing connection if any
    this.disconnect();

    this.connectionStatus.set({ status: ConnectionStatus.CONNECTING });

    this.eventSource = new EventSource(url);

    this.eventSource.onopen = () => {
      this.connectionStatus.set({ status: ConnectionStatus.CONNECTED });
    };

    this.eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as Notification;
        this.notification.set(data); // ✅ Update signal directly
      } catch (error) {
        console.error('Failed to parse SSE event data:', error);
        this.connectionStatus.set({
          status: ConnectionStatus.ERROR,
          error: 'Invalid event data format'
        });
      }
    };

    this.eventSource.onerror = () => {
      this.connectionStatus.set({
        status: ConnectionStatus.ERROR,
        error: 'SSE connection error'
      });
    };
  }

  /**
   * Disconnect from SSE
   */
  disconnect(): void {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
      this.connectionStatus.set({ status: ConnectionStatus.DISCONNECTED });
    }
  }
}
