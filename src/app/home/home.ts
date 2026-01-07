import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  // Variable pour le titre
  pageTitle = 'Bienvenue sur notre boutique';

  constructor(private router: Router) {}

  // Fonction quand on clique sur le bouton
  goToProducts() {
    this.router.navigate(['/products']); // Va à la page produits
  }
}
