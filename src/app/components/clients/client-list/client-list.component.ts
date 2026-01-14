import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientsService } from '../../../services/clients.service';
import { Client } from '../../../models/add-client';

@Component({
  selector: 'app-client-list',
  imports: [CommonModule],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss',
})
export class ClientListComponent implements OnInit {
  clientes: Client[] = [];
  clientesPaginados: Client[] = [];
  carregando = false;
  erro = '';
  
  // Paginação
  paginaAtual = 1;
  itensPorPagina = 10;
  totalPaginas = 0;

  constructor(private clientService: ClientsService) {}

  ngOnInit(): void {
    this.carregarClientes();
  }

  carregarClientes(): void {
    this.carregando = true;
    this.erro = '';
    
    this.clientService.listAllClients().subscribe({
      next: (dados) => {
        this.clientes = dados;
        this.calcularPaginacao();
        this.atualizarClientesPaginados();
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao carregar clientes:', erro);
        this.erro = 'Erro ao carregar a lista de clientes. Tente novamente.';
        this.carregando = false;
      }
    });
  }

  calcularPaginacao(): void {
    this.totalPaginas = Math.ceil(this.clientes.length / this.itensPorPagina);
    if (this.paginaAtual > this.totalPaginas) {
      this.paginaAtual = 1;
    }
  }

  atualizarClientesPaginados(): void {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;
    this.clientesPaginados = this.clientes.slice(inicio, fim);
  }

  irParaPagina(pagina: number): void {
    if (pagina >= 1 && pagina <= this.totalPaginas) {
      this.paginaAtual = pagina;
      this.atualizarClientesPaginados();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  paginaAnterior(): void {
    this.irParaPagina(this.paginaAtual - 1);
  }

  proximaPagina(): void {
    this.irParaPagina(this.paginaAtual + 1);
  }

  obterNumeroPaginas(): number[] {
    const paginas: number[] = [];
    for (let i = 1; i <= this.totalPaginas; i++) {
      paginas.push(i);
    }
    return paginas;
  }

  formatarData(data: string): string {
    if (!data) return '-';
    return new Date(data).toLocaleDateString('pt-BR');
  }
}
