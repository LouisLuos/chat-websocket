import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChatSocketService } from './service/ChatSocketService';
import { StatusConexao } from './types/status_conexao';

const STATUS_LABELS: Record<StatusConexao, string> = {
  connecting: 'Conectando...',
  open: 'Conectado',
  close: 'Desconectado',
  error: 'Erro na conexão',
};

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  protected readonly title = signal('frontend');
  private readonly chatSocket = inject(ChatSocketService);

  protected readonly status = this.chatSocket.status;
  protected readonly statusMessage = computed(() => STATUS_LABELS[this.status()]);

  constructor() {
    this.chatSocket.connect('ws://localhost:8080');
  }

  ngOnDestroy(): void {
    this.chatSocket.disconnect();
  }
}
