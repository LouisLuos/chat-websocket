import { Injectable, OnDestroy, signal } from "@angular/core";
import { StatusConexao } from "../types/status_conexao";


@Injectable({ providedIn: 'root' })

export class ChatSocketService implements OnDestroy {
    private socket: WebSocket | null = null;
    private readonly statusAtual = signal<StatusConexao>("close")
    readonly status = this.statusAtual.asReadonly()

    connect(url: string) {
        this.statusAtual.set("connecting")
        this.socket = new WebSocket(url)
        this.socket.addEventListener("open", () => {
            this.statusAtual.set("open")
        })

        this.socket.addEventListener("close", () => {
            this.statusAtual.set("close")
        })

        this.socket.addEventListener("error", () => {
            this.statusAtual.set("error")
        })

    }

    disconnect(): void {
        if(this.socket !== null) {
       this.socket.close();
       this.socket = null     
        }
    }

    ngOnDestroy(): void {
    this.disconnect();
  }
}   