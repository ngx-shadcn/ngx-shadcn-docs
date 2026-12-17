import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  UiBadge,
  UiButton,
  UiCommand,
  UiDialog,
  UiDirectionService,
  UiKbd,
  UiSheet,
  UiThemeService,
  UiToaster,
} from '@ngx-shadcn/ui';
import { DOC_COMPONENTS } from './data/components-registry';

@Component({
  selector: 'docs-root',
  imports: [
    RouterLink, RouterLinkActive, RouterOutlet,
    UiBadge, UiButton, UiCommand, UiDialog, UiKbd, UiSheet, UiToaster,
  ],
  host: {
    '(document:keydown)': 'onGlobalKeydown($event)',
  },
  template: `
    <div class="min-h-screen flex flex-col bg-background text-foreground">
      <!-- Sticky Top Navbar -->
      <header class="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div class="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
          <div class="flex items-center gap-6">
            <button
              uiButton
              variant="ghost"
              size="icon"
              class="md:hidden"
              aria-label="Open menu"
              (click)="mobileOpen.set(true)"
            >
              ☰
            </button>

            <a routerLink="/" class="flex items-center gap-2 font-bold tracking-tight">
              <span class="inline-flex size-6 items-center justify-center rounded-md bg-primary text-xs text-primary-foreground">S</span>
              <span>&#64;ngx-shadcn/ui</span>
              <span uiBadge variant="secondary" class="hidden sm:inline-flex text-[10px]">v2.1</span>
            </a>

            <nav class="hidden md:flex items-center gap-1 text-sm">
              <a uiButton variant="ghost" size="sm" routerLink="/docs/introduction" routerLinkActive="bg-accent">Docs</a>
              <a uiButton variant="ghost" size="sm" routerLink="/docs/components" routerLinkActive="bg-accent">Components</a>
              <a uiButton variant="ghost" size="sm" routerLink="/examples" routerLinkActive="bg-accent">Examples</a>
              <a uiButton variant="ghost" size="sm" routerLink="/docs/theming" routerLinkActive="bg-accent">Themes</a>
              <a uiButton variant="ghost" size="sm" routerLink="/docs/forms" routerLinkActive="bg-accent">Forms</a>
            </nav>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="hidden sm:inline-flex h-8 w-52 items-center justify-between rounded-md border border-input bg-muted/40 px-2.5 text-xs text-muted-foreground hover:bg-accent cursor-pointer"
              (click)="searchOpen.set(true)"
            >
              <span>Search components...</span>
              <span class="flex items-center gap-0.5"><kbd uiKbd>⌘</kbd><kbd uiKbd>K</kbd></span>
            </button>

            <button
              uiButton
              variant="outline"
              size="sm"
              (click)="dir.toggle()"
              title="Toggle LTR / RTL direction"
            >
              {{ dir.dir().toUpperCase() }}
            </button>

            <button
              uiButton
              variant="outline"
              size="sm"
              (click)="theme.toggle()"
              title="Toggle Dark / Light mode"
            >
              {{ theme.theme() === 'dark' ? '☀️' : '🌙' }}
            </button>
          </div>
        </div>
      </header>

      <!-- Route Content -->
      <div class="flex-1">
        <router-outlet />
      </div>

      <!-- Footer -->
      <footer class="border-t py-6 text-center text-xs text-muted-foreground">
        Built with Angular v21 Signals &amp; Tailwind CSS v4 · Open Source MIT License · &#64;ngx-shadcn/ui
      </footer>

      <!-- Global Command Search Modal (Cmd+K / Ctrl+K) -->
      <ui-dialog [(open)]="searchOpen" class="p-0 overflow-hidden max-w-lg" [showCloseButton]="false">
        <ui-command [(search)]="searchQuery" placeholder="Search 66 components or guides...">
          <div class="px-2 py-1 text-xs font-medium text-muted-foreground">Components</div>
          @for (c of searchResults(); track c.slug) {
            <button
              type="button"
              class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer"
              (click)="goToComponent(c.slug)"
            >
              <span>{{ c.title }}</span>
              <span class="text-xs text-muted-foreground">{{ c.category }}</span>
            </button>
          } @empty {
            <div class="py-6 text-center text-sm text-muted-foreground">No matching components.</div>
          }
        </ui-command>
      </ui-dialog>

      <!-- Mobile Navigation Drawer -->
      <ui-sheet [(open)]="mobileOpen" side="left">
        <div class="space-y-4">
          <div class="font-bold">&#64;ngx-shadcn/ui</div>
          <nav class="flex flex-col gap-1 text-sm">
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/" (click)="mobileOpen.set(false)">Home</a>
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/docs/introduction" (click)="mobileOpen.set(false)">Introduction</a>
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/docs/installation" (click)="mobileOpen.set(false)">Installation</a>
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/docs/components" (click)="mobileOpen.set(false)">All 66 Components</a>
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/examples" (click)="mobileOpen.set(false)">Examples &amp; Demos</a>
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/docs/theming" (click)="mobileOpen.set(false)">Theming</a>
            <a class="rounded-md px-2 py-1.5 hover:bg-accent" routerLink="/docs/forms" (click)="mobileOpen.set(false)">Forms (CVA)</a>
          </nav>
        </div>
      </ui-sheet>

      <ui-toaster />
    </div>
  `,
})
export class App {
  private readonly router = inject(Router);
  protected readonly theme = inject(UiThemeService);
  protected readonly dir = inject(UiDirectionService);

  protected readonly searchOpen = signal(false);
  protected readonly mobileOpen = signal(false);
  protected readonly searchQuery = signal('');

  protected readonly searchResults = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const list = q
      ? DOC_COMPONENTS.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.slug.includes(q) ||
            c.category.toLowerCase().includes(q)
        )
      : DOC_COMPONENTS.slice(0, 12);
    return list.slice(0, 15);
  });

  protected onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchOpen.update((v) => !v);
    }
  }

  protected goToComponent(slug: string): void {
    this.searchOpen.set(false);
    this.searchQuery.set('');
    this.router.navigate(['/docs/components', slug]);
  }
}
