import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationOutline, searchOutline, mapOutline, checkmarkCircleOutline, search, bulbOutline, homeOutline
, personOutline, } from 'ionicons/icons';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton, IonCard, IonCardContent],
})

export class HomePage {
  constructor(private router: Router) {
    // Registrar os ícones necessários
    addIcons({
      'location-outline': locationOutline,
      'search-outline': searchOutline,
      'map-outline': mapOutline,
      'checkmark-circle-outline': checkmarkCircleOutline,
      'search': search,
      'bulb-outline': bulbOutline,
      'home-outline': homeOutline,
      'person-outline': personOutline,
    });
  }

  // Função para navegar para a página de busca
  startSearch() {
    this.router.navigate(['/consultar']);
  }
  // Função para navegar para a página sobre mim
  goToAboutMe() {
    this.router.navigate(['/sobre-mim']);
  }
}
