import { Component, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UiBadge, UiInput } from '@ngx-shadcn/ui';
import { DOC_CATEGORIES, DOC_COMPONENTS } from '../data/components-registry';

@Component({
  selector: 'docs-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, UiBadge, UiInput],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:gap-8">
        <!-- Sidebar -->
        <aside class="hidden md:block w-64 shrink-0 border-e py-6 pe-4 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
          <div class="mb-4">
            <input
              uiInput
              type="search"
              placeholder="Filter sidebar..."
              [value]="filter()"
              (input)="filter.set($any($event.target).value)"
            />
          </div>

          <div class="space-y-6 text-sm">
            <div>
              <h4 class="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Getting Started
              </h4>
              <nav class="space-y-0.5">
                @for (g of guides; track g.slug) {
                  <a
                    [routerLink]="['/docs', g.slug]"
                    routerLinkActive="bg-accent text-accent-foreground font-medium"
                    class="block rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    {{ g.label }}
                  </a>
                }
              </nav>
            </div>

            <div>
              <div class="mb-2 flex items-center justify-between px-2">
                <a routerLink="/docs/components" class="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground">
                  Components ({{ totalCount }})
                </a>
              </div>

              @for (group of groupedComponents(); track group.category) {
                <div class="mb-4">
                  <div class="mb-1 px-2 text-[11px] font-medium text-muted-foreground/80">
                    {{ group.category }}
                  </div>
                  <nav class="space-y-0.5">
                    @for (c of group.items; track c.slug) {
                      <a
                        [routerLink]="['/docs/components', c.slug]"
                        routerLinkActive="bg-accent text-accent-foreground font-medium"
                        class="flex items-center justify-between rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      >
                        <span>{{ c.title }}</span>
                        @if (c.isNew) {
                          <span uiBadge variant="secondary" class="px-1.5 py-0 text-[10px]">New</span>
                        }
                      </a>
                    }
                  </nav>
                </div>
              }
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="min-w-0 flex-1 py-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class DocsLayout {
  protected readonly filter = signal('');
  protected readonly totalCount = DOC_COMPONENTS.length;

  protected readonly guides = [
    { slug: 'introduction', label: 'Introduction' },
    { slug: 'installation', label: 'Installation' },
    { slug: 'theming', label: 'Theming' },
    { slug: 'cli', label: 'CLI & Registry' },
    { slug: 'direction', label: 'Dark Mode & RTL' },
    { slug: 'forms', label: 'Angular Forms (CVA)' },
  ];

  protected readonly groupedComponents = computed(() => {
    const q = this.filter().trim().toLowerCase();
    return DOC_CATEGORIES.map((category) => ({
      category,
      items: DOC_COMPONENTS.filter(
        (c) =>
          c.category === category &&
          (!q || c.title.toLowerCase().includes(q) || c.slug.includes(q))
      ),
    })).filter((g) => g.items.length > 0);
  });
}
