import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, formatDate } from '@angular/common';
import { ClientsService } from '../../../services/clients.service';
import { Client } from '../../../models/add-client';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss',
})
export class CadastroComponent implements OnInit {
  formulario!: FormGroup;
  mensagemSucesso = false;
  mensagemErro = '';
  client!: Client;

  constructor(private fb: FormBuilder,
              private clientService: ClientsService,
              private router: Router) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  private inicializarFormulario(): void {
    this.formulario = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]],
      email: ['', [Validators.required, Validators.email]],
      termos: [false, Validators.requiredTrue]
    });
  }

  formatarCPF(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');

    if (value.length > 0) {
      value = value.replace(/(\d{3})(\d)/, '$1.$2');
      value = value.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
      value = value.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
    }

    this.formulario.patchValue({ cpf: value });
  }

  isCampoInvalido(nomeCampo: string): boolean {
    const campo = this.formulario.get(nomeCampo);
    return !!(campo && campo.invalid && (campo.dirty || campo.touched));
  }

  onSubmit(): void {
    if (this.formulario.valid) {
      this.getClientFormValue();
      this.clientService.addClient(this.client).subscribe({
        next: () => {
          this.setSuccessMessage();
        },
        error: (error) => {
          this.setErrorMessage(error.error?.message);
        }
      })
    }
  }

  private getClientFormValue() {
    var data = formatDate(new Date(), 'dd/MM/yyyy', 'pt-BR');
    var clientData: Client = {
      name: this.formulario.controls['nome'].value,
      cpf: this.formulario.controls['cpf'].value,
      email: this.formulario.controls['email'].value,
      createdDate: data,
    }

    this.client = clientData;
  }

  private setErrorMessage(message: string) {
    this.mensagemErro = message;
    this.formulario.reset();
    setTimeout(() => {
      this.mensagemErro = '';
    }, 2000);
  }

  private setSuccessMessage() {
    this.mensagemSucesso = true;
    this.formulario.reset();
    setTimeout(() => {
      this.mensagemSucesso = false;
      this.router.navigateByUrl('/home');
    }, 3000);
  }

}

