import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiBadge, UiButton, UiCard, UiCardDescription, UiCardHeader, UiCardTitle, UiInput } from '@ngx-shadcn/ui';
import { DOC_CATEGORIES, DOC_COMPONENTS } from '../data/components-registry';

@Component({
  selector: 'docs-components-index-page',
  imports: [
    RouterLink, UiBadge, UiButton,
    UiCard, UiCardDescription, UiCardHeader, UiCardTitle, UiInput,
  ],
  template: `
    <div class="space-y-6">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Components</h1>
        <p class="text-muted-foreground">
          All {{ total }} standalone Angular v21 components in shadcn-ng. Click any component for live interactive previews, code snippets, and API docs.
        </p>
      </div>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          uiInput
          type="search"
          class="max-w-sm"
          placeholder="Search 66 components..."
          [value]="query()"
          (input)="query.set($any($event.target).value)"
        />
        <div class="flex flex-wrap gap-1.5">
          <button uiButton size="sm" [variant]="selectedCategory() === 'All' ? 'default' : 'outline'" (click)="selectedCategory.set('All')">
            All
          </button>
          @for (cat of categories; track cat) {
            <button uiButton size="sm" [variant]="selectedCategory() === cat ? 'default' : 'outline'" (click)="selectedCategory.set(cat)">
              {{ cat }}
            </button>
          }
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (c of filtered(); track c.slug) {
          <a [routerLink]="['/docs/components', c.slug]" class="block group">
            <div uiCard class="h-full transition-colors group-hover:border-primary/50">
              <div uiCardHeader>
                <div class="flex items-center justify-between gap-2">
                  <h3 uiCardTitle class="text-base">{{ c.title }}</h3>
                  @if (c.isNew) {
                    <span uiBadge>New</span>
                  }
                </div>
                <p uiCardDescription class="line-clamp-2 text-xs">{{ c.description }}</p>
              </div>
            </div>
          </a>
        }
      </div>
    </div>
  `,
})
export class ComponentsIndexPage {
  protected readonly total = DOC_COMPONENTS.length;
  protected readonly categories = DOC_CATEGORIES;
  protected readonly query = signal('');
  protected readonly selectedCategory = signal<string>('All');

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.selectedCategory();
    return DOC_COMPONENTS.filter(
      (c) =>
        (cat === 'All' || c.category === cat) &&
        (!q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.slug.includes(q))
    );
  });
}
