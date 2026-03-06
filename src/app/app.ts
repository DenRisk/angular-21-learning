import { Component, computed, linkedSignal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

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
  readonly searchQuery = signal('');
  readonly activeItem  = signal<NavItem | null>(null);

  readonly navSections = signal<NavSection[]>([
    {
      title: 'Einführung',
      icon: '◎',
      expanded: true,
      items: [
        { id: 'getting-started', label: 'Erste Schritte', section: 'Einführung' },
        { id: 'installation',   label: 'Installation',   section: 'Einführung' },
        { id: 'overview',       label: 'Übersicht',      section: 'Einführung' },
      ]
    },
    {
      title: 'Grundlagen',
      icon: '◈',
      expanded: false,
      items: [
        { id: 'components', label: 'Components', section: 'Grundlagen' },
        { id: 'templates',  label: 'Templates',  section: 'Grundlagen' },
        { id: 'directives', label: 'Directives', section: 'Grundlagen' },
        { id: 'services',   label: 'Services',   section: 'Grundlagen' },
      ]
    },
    {
      title: 'Routing',
      icon: '⬡',
      expanded: false,
      items: [
        { id: 'routes',    label: 'Routen definieren', section: 'Routing' },
        { id: 'guards',    label: 'Guards',            section: 'Routing' },
        { id: 'lazy-load', label: 'Lazy Loading',      section: 'Routing' },
      ]
    },
    {
      title: 'Formulare',
      icon: '▣',
      expanded: false,
      items: [
        { id: 'reactive',   label: 'Reactive Forms', section: 'Formulare' },
        { id: 'template',   label: 'Template Forms', section: 'Formulare' },
        { id: 'validation', label: 'Validierung',    section: 'Formulare' },
      ]
    },
    {
      title: 'HTTP & API',
      icon: '◇',
      expanded: false,
      items: [
        { id: 'httpclient',   label: 'HttpClient',   section: 'HTTP & API' },
        { id: 'interceptors', label: 'Interceptors', section: 'HTTP & API' },
        { id: 'observables',  label: 'Observables',  section: 'HTTP & API' },
      ]
    },
  ]);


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
    // this.router.navigate([item.route]);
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
