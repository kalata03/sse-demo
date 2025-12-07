/**
 * Represents a Server-Sent Event notification
 */
export interface Notification {
  message: string;
  timestamp: string;
  triggeredBy: string;
  status: AircraftStatus;
}

/**
 * Aircraft Statuses enum
 */
export enum AircraftStatus {
  Operational = 'OPERATIONAL',
  Maintenance = 'MAINTENANCE',
  Grounded = 'GROUNDED',
}

/**
 * Connection status for SSE
 */
export enum ConnectionStatus {
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
  ERROR = 'error',
}

/**
 * SSE connection state including status and error information
 */
export interface SseConnectionState {
  status: ConnectionStatus;
  error?: string;
}
