import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonCard, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-sobre-mim',
  templateUrl: './sobre-mim.page.html',
  styleUrls: ['./sobre-mim.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonCard, IonButton, IonIcon],
})
export class SobreMimPage {
  constructor(private router: Router) {}


backToHome() {
    this.router.navigate(['/home']);
  }

  consultaCep() {
    this.router.navigate(['/consultar']);
  }
}
