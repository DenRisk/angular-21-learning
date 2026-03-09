import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Router, RouterOutlet } from '@angular/router';
import {NAV_CONFIG} from './config/nav.config';

export interface NavItem {
  id: string;
  label: string;
  section: string;
  route?: string;
}

export interface NavSection {
  title: string;
  icon: string;
  expanded: boolean;
  items: NavItem[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  private router = inject(Router);

  readonly searchQuery = signal('');
  readonly activeItem  = signal<NavItem>(NAV_CONFIG[0].items[0]);
  readonly navSections = signal<NavSection[]>(NAV_CONFIG);

  readonly allItems = computed(() =>
    this.navSections().flatMap(s => s.items)
  );

  readonly filteredSections = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();

    if (!q) return this.navSections();

    return this.navSections()
      .map(section => ({
        ...section,
        expanded: true,
        items: section.items.filter(item =>
          item.label.toLowerCase().includes(q)
        )
      }))
      .filter(section => section.items.length > 0);
  });

  readonly currentIndex = linkedSignal(() =>
    this.allItems().findIndex(i => i.id === this.activeItem()?.id)
  );

  readonly hasPrev = computed(() => this.currentIndex() > 0);
  readonly hasNext = computed(() => this.currentIndex() < this.allItems().length - 1);

  // ─── Actions ─────────────────────────────────────────────────────────────
  toggleSection(sectionTitle: string): void {
    this.navSections.update(sections =>
      sections.map(s =>
        s.title === sectionTitle ? { ...s, expanded: !s.expanded } : s
      )
    );
  }

  navigate(item: NavItem): void {
    this.activeItem.set(item);
    this.router.navigate([`${item.section.toLowerCase()}/${item.id}`]);
  }

  prevItem(): void {
    const prev = this.allItems()[this.currentIndex() - 1];
    if (prev) this.navigate(prev);
  }

  nextItem(): void {
    const next = this.allItems()[this.currentIndex() + 1];
    if (next) this.navigate(next);
  }

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }
}
