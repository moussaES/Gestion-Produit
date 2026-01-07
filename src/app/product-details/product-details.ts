import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css'],
})
export class ProductDetails implements OnInit {

  // Produit récupéré depuis le back-end
  produits: any = null;

  constructor(
    private route: ActivatedRoute,   // Pour lire l'id dans l'URL
    private router: Router,          // Pour revenir à la liste
    private http: HttpClient ,        // Pour appeler le back-end
    private cdr: ChangeDetectorRef 
  ) {}

  // Exécuté au chargement du composant
  ngOnInit() {
    const productId = Number(this.route.snapshot.paramMap.get('id'));
    this.getProductById(productId);
  }

  // Récupérer un produit par son ID depuis le back-end
  getProductById(id: number) {
    this.http
      .get(`http://localhost/Gestion_produit/produits/get_form_details?id=${id}`)
      .subscribe((reponse: any) => {
        console.log('Reponse =', reponse);

        // Vérifie que le status est true et que data existe
        if (reponse.status && reponse.data) {
          this.produits = reponse.data; // <- directement l'objet
          console.log(this.produits);
          this.cdr.detectChanges();
          
        } else {
          this.produits = null;
        }
      });
  }



  // Retour à la liste des produits
  goBack() {
    this.router.navigate(['/products']);
  }
  
}
