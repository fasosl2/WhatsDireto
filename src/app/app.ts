import { Component, inject, ViewChild, TemplateRef, afterNextRender } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule], // Garante que o [formGroup] funcione
  templateUrl: './app.html', // Aponta para o seu arquivo HTML
  styleUrl: './app.scss'
})
export class App {
  private modalService = inject(NgbModal);
  private fb = inject(FormBuilder);

  // 1. CAPTURA: O nome 'modalInsertNumber' tem que ser igual ao # do HTML
  @ViewChild('modalInsertNumber') modalTemplate!: TemplateRef<any>;

  // 2. FORMULÁRIO: Define o campo numeroTelefone que está no seu input
  formulario = this.fb.group({
    numeroTelefone: ['', [Validators.required, Validators.pattern('^[0-9]*$')]]
  });

  constructor() {
    // 3. ABERTURA AUTOMÁTICA: Roda assim que a página carrega
    afterNextRender(() => {
      this.abrirModal(this.modalTemplate);
    });
  }

  // Método usado tanto pelo botão "Começar" quanto pelo auto-open
  abrirModal(content: any) {
    this.modalService.open(content, { 
      centered: true, 
      backdrop: 'static', // Impede fechar clicando no fundo
      keyboard: false,    // Impede fechar com a tecla ESC
      size: 'lg' 
    });
  }

  enviar(modalRef: any) {
    if (this.formulario.valid) {
      console.log('Número capturado:', this.formulario.value.numeroTelefone);
      
      const url = `https://wa.me/55${this.formulario.value.numeroTelefone}`;

      // 2. Abre em uma nova aba
      window.open(url, '_blank');
      
      //modalRef.close();
      this.formulario.reset();
    }
  }
}