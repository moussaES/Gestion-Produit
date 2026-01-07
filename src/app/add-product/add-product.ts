import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-product.html',
  styleUrls: ['./add-product.css'],
})
export class AddProduct {

  // Champs du formulaire
  nom: string = '';
  prix: number = 0;
  description: string = '';

  // Objet produit
  new_product: any = {};

  constructor(private http: HttpClient) {}

  // Fonction d'ajout du produit (même style que add_articles)
  add_product() {

    // Remplissage de l'objet à envoyer
    this.new_product = {
      nom: this.nom,
      prix: this.prix,
      description: this.description
    };

    // Appel HTTP POST vers le back-end
    this.http.post('http://localhost/Gestion_produit/produits/add', this.new_product)
      .subscribe((reponse: any) => {
        console.log('Reponse =', reponse);

        // Réinitialisation du formulaire
        this.nom = '';
        this.prix = 0;
        this.description = '';
      });
  }
}
