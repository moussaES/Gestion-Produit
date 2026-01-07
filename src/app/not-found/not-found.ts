import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.html',
  styleUrls: ['./not-found.css'],
})
export class NotFound {
  constructor(private router: Router) {}

  // Retour à l'accueil
  goHome() {
    this.router.navigate(['/home']);
  }
}
