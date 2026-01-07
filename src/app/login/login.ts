import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  email: string = '';
  mot_de_passe: string = '';
  messageerreur: string = '';

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  login() {

    // 🔹 VALIDATIONS (ON GARDE TES RÈGLES)
    if (!this.email.includes('@') || !this.email.includes('.')) {
      this.messageerreur = 'Email invalide';
      return;
    }

    if (this.mot_de_passe.length < 8 || this.mot_de_passe.length > 12) {
      this.messageerreur = 'Le mot de passe doit avoir entre 8 et 12 caractères';
      return;
    }

    const caractereSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(this.mot_de_passe);
    const nombreInclut = /[0-9]/.test(this.mot_de_passe);

    if (!caractereSpecial || !nombreInclut) {
      this.messageerreur = 'Le mot de passe doit contenir 1 caractère spécial et 1 chiffre';
      return;
    }

    // 🔹 APPEL BACK-END
    const data = {
      email: this.email,
      mot_de_passe: this.mot_de_passe
    };

    this.http.post(
      'http://localhost/Gestion_produit/utilisateurs/get',
      data
    ).subscribe({
      next: (reponse: any) => {

        if (reponse.status === true) {
          // ✅ Login OK
          localStorage.setItem('user', JSON.stringify(reponse.user));
          this.router.navigate(['/home']);
          console.log(reponse);
          
        } else {
          this.messageerreur = reponse.message || 'Email ou mot de passe incorrect';
        }
      },
      error: () => {
        this.messageerreur = 'Erreur serveur, réessayez plus tard';
      }
    });
  }
}
