import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AddProduct } from '../add-product/add-product';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, AddProduct],
  templateUrl: './products-list.html',
  styleUrls: ['./products-list.css'],
})
export class ProductsList implements OnInit {

  // Tableau des produits
  produits: any[] = [];  // <- typé comme tableau vide par défaut

  constructor(private router: Router, private http: HttpClient) {}

 ngOnInit() {
  this.loadproduits();
}

loadproduits() {
  this.http.get('http://localhost/Gestion_produit/produits/get')
    .subscribe((reponse: any) => {
      if (reponse.status) {
        // On récupère le tableau de produits correctement
        this.produits = reponse.data;
      } else {
        this.produits = [];
      }
    }, (err) => {
      console.error('Erreur lors du chargement des produits', err);
      this.produits = [];
    });
}



  // Voir détails
  viewDetails(productId: number) {
    this.router.navigate(['/products', productId]);
  }
  viewProduit(){
    this.loadproduits();
  }

  // Ajouter un produit depuis le composant enfant
  ajouterProduit(newProduct: any) {
    this.http.post('http://localhost/Gestion_produit/produits/add', newProduct)
      .subscribe((reponse: any) => {
        if (reponse.status) {
          // Recharge la liste après ajout
          this.loadproduits();
        }
      });
  }

}
