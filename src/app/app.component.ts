import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Product {
  name: string;
  description: string;
  image: string;
}

interface ProductCategory {
  title: string;
  products: Product[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  companyName = 'UZ Growth';
  headline = 'Delicious products crafted to grow your brand appeal';
  heroDescription =
    'A modern showcase website template for snack and beverage brands. Built with Angular, styled for credibility, and optimized for mobile-first browsing.';

  featuredMessage = 'Tap a product to highlight it here.';

  categories: ProductCategory[] = [
    {
      title: 'Snacks',
      products: [
        {
          name: 'Chin Chin',
          description: 'Crunchy golden bites that pair perfectly with tea, parties, and daily treats.',
          image: 'assets/images/chin-chin.svg'
        },
        {
          name: 'Cookies',
          description: 'Soft and crispy cookie selections baked for everyday joy and premium gifting.',
          image: 'assets/images/cookies.svg'
        }
      ]
    },
    {
      title: 'Drinks',
      products: [
        {
          name: 'Fresh Drinks',
          description: 'Refreshing fruit-inspired beverages that bring color and energy to every sip.',
          image: 'assets/images/drinks.svg'
        }
      ]
    },
    {
      title: 'Cupcakes',
      products: [
        {
          name: 'Signature Cupcakes',
          description: 'Fluffy, flavorful cupcakes with creamy frosting designed for celebrations.',
          image: 'assets/images/cupcakes.svg'
        }
      ]
    }
  ];

  onFeatureProduct(product: Product): void {
    this.featuredMessage = `${product.name}: ${product.description}`;
  }

  currentYear = new Date().getFullYear();
}
