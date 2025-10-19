import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import {homeOutline,
businessOutline,
flagOutline,
closeCircleOutline,
informationCircleOutline,
shieldCheckmarkOutline,
flashOutline,
personOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  selector: 'app-consulta',
  templateUrl: './consultar.page.html',
  styleUrls: ['./consultar.page.scss'],
})
export class ConsultarPage {
  cep: string = '';
  dados: any = null;
  errorMessage: string = '';

  constructor(private router: Router) {
    addIcons({
      'home-outline': homeOutline,
      'business-outline': businessOutline,
      'flag-outline': flagOutline,
      'close-circle-outline': closeCircleOutline,
      'information-circle-outline': informationCircleOutline,
      'shield-checkmark-outline': shieldCheckmarkOutline,
      'flash-outline': flashOutline,
      'person-outline': personOutline,
    });
  }

  resetResponse() {
    this.dados = null;
    this.errorMessage = '';
  }

  formatCep() {
    // Remove todos os caracteres não numéricos
    let cepNumerico = this.cep.replace(/\D/g, '');
    
    // Limita a 8 dígitos
    if (cepNumerico.length > 8) {
      cepNumerico = cepNumerico.substr(0, 8);
    }
    
    // Adiciona o hífen na posição correta
    if (cepNumerico.length > 5) {
      this.cep = cepNumerico.replace(/(\d{5})(\d)/, '$1-$2');
    } else {
      this.cep = cepNumerico;
    }
  }

  async consultarCep() {
    this.resetResponse(); // Reseta a resposta antes de consultar
    
    // Remove formatação para validação
    const cepLimpo = this.cep.replace(/\D/g, '');
  
    if (!cepLimpo || cepLimpo.length !== 8) {
      this.errorMessage = 'Por favor, digite um CEP válido com 8 dígitos.';
      return;
    }
  
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      if (!response.ok) {
        throw new Error('Erro na consulta. Tente novamente.');
      }
      
      const resultado = await response.json();
      
      if (resultado.erro) {
        throw new Error('CEP não encontrado. Verifique se digitou corretamente.');
      }
      
      this.dados = resultado;
    } catch (error: any) {
      this.errorMessage = error instanceof Error ? error.message : 'Erro desconhecido na consulta.';
    }
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  goToAboutMe() {
    this.router.navigate(['/sobre-mim']);
  }
  
}
