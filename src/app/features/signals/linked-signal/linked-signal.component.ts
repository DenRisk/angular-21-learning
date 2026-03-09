import {Component, computed, linkedSignal, signal} from '@angular/core';

type Product = {
  id: number;
  name: string;
  category: 'hardware' | 'software' | 'service';
};

const PRODUCTS: Product[] = [
  {id: 1, name: 'Laptop', category: 'hardware'},
  {id: 2, name: 'Keyboard', category: 'hardware'},
  {id: 3, name: 'Mouse', category: 'hardware'},
  {id: 4, name: 'Monitor', category: 'hardware'},
  {id: 5, name: 'Docking Station', category: 'hardware'},
  {id: 6, name: 'Antivirus', category: 'software'},
  {id: 7, name: 'Operating System', category: 'software'},
  {id: 8, name: 'Office Suite', category: 'software'},
  {id: 9, name: 'Photo Editor', category: 'software'},
  {id: 10, name: 'Cloud Backup', category: 'service'},
  {id: 11, name: 'IT Support', category: 'service'},
  {id: 12, name: 'System Monitoring', category: 'service'},
  {id: 13, name: 'Security Audit', category: 'service'},
];

@Component({
  selector: 'app-linked-signals',
  imports: [],
  templateUrl: './linked-signal.component.html',
  styleUrl: './linked-signal.component.scss',
})
export class LinkedSignal {

  readonly products = signal<Product[]>(PRODUCTS)

  categories = computed<string[]>(() => {
    const unique = new Set(this.products().map(p => p.category));
    return ['all', ...unique];
  });

  readonly selectedCategory = linkedSignal({
    source: this.categories,
    computation: (newOptions, previous) => newOptions.find((opt) => opt === previous?.value) ?? newOptions[0],
  })

  readonly filteredProducts = computed(() => this.products().filter(p => {
    if (this.selectedCategory() === 'all') {
      return true
    }

    return p.category === this.selectedCategory();
  }));


  protected removeItem(id: number) {
    this.products.update(products => products.filter(p => p.id !== id));
  }
}
