import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import {
  UiBadge,
  UiBreadcrumb,
  UiBreadcrumbItem,
  UiBreadcrumbLink,
  UiBreadcrumbList,
  UiButton,
  UiCodeBlock,
  UiSeparator,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  UiTabs,
} from '@ngx-shadcn/ui';
import { ComponentPreview } from '../components/component-preview';
import { DOC_COMPONENTS } from '../data/components-registry';

@Component({
  selector: 'docs-component-detail-page',
  imports: [
    RouterLink,
    UiBadge, UiBreadcrumb, UiBreadcrumbItem, UiBreadcrumbLink, UiBreadcrumbList,
    UiButton, UiCodeBlock, UiSeparator,
    UiTable, UiTableBody, UiTableCell, UiTableHead, UiTableHeader, UiTableRow,
    UiTabs, ComponentPreview,
  ],
  template: `
    @if (meta(); as c) {
      <div class="max-w-4xl space-y-8">
        <!-- Breadcrumb -->
        <nav uiBreadcrumb>
          <ol uiBreadcrumbList>
            <li uiBreadcrumbItem><a uiBreadcrumbLink routerLink="/docs/introduction">Docs</a></li>
            <li aria-hidden="true">/</li>
            <li uiBreadcrumbItem><a uiBreadcrumbLink routerLink="/docs/components">Components</a></li>
            <li aria-hidden="true">/</li>
            <li uiBreadcrumbItem class="font-medium text-foreground">{{ c.title }}</li>
          </ol>
        </nav>

        <!-- Header -->
        <div class="space-y-2">
          <div class="flex items-center gap-2.5">
            <h1 class="text-3xl font-bold tracking-tight">{{ c.title }}</h1>
            <span uiBadge variant="secondary">{{ c.category }}</span>
            @if (c.isNew) {
              <span uiBadge>New</span>
            }
          </div>
          <p class="text-muted-foreground">{{ c.description }}</p>
        </div>

        <!-- Preview / Code Tabs -->
        <ui-tabs [tabs]="tabs" [(activeTab)]="activeTab">
          @if (activeTab() === 'preview') {
            <div class="mt-3 flex min-h-[280px] w-full items-center justify-center rounded-xl border bg-background p-6 sm:p-10">
              <docs-component-preview [slug]="c.slug" />
            </div>
          } @else {
            <div class="mt-3">
              <ui-code-block [title]="c.slug + '.example.html'" [code]="c.code" />
            </div>
          }
        </ui-tabs>

        <!-- CLI Installation -->
        <section class="space-y-3">
          <h2 class="text-xl font-semibold tracking-tight">Installation</h2>
          <ui-code-block title="npm" code="npm i &#64;ngx-shadcn/ui" />
          <ui-code-block title="Import" [code]="importSnippet()" />
        </section>

        <ui-separator />

        <!-- API Reference -->
        <section class="space-y-3">
          <h2 class="text-xl font-semibold tracking-tight">API Reference</h2>
          @if (c.selectors.length) {
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="text-muted-foreground">Selectors:</span>
              @for (s of c.selectors; track s) {
                <code class="rounded bg-muted px-1.5 py-0.5 font-mono">{{ s }}</code>
              }
            </div>
          }

          @if (c.props.length) {
            <div class="rounded-md border overflow-x-auto">
              <table uiTable>
                <thead uiTableHeader>
                  <tr uiTableRow>
                    <th uiTableHead>Component</th>
                    <th uiTableHead>Property</th>
                    <th uiTableHead>Kind</th>
                    <th uiTableHead>Type</th>
                    <th uiTableHead>Default</th>
                  </tr>
                </thead>
                <tbody uiTableBody>
                  @for (p of c.props; track p.owner + ':' + p.name) {
                    <tr uiTableRow>
                      <td uiTableCell class="font-mono text-xs">{{ p.owner }}</td>
                      <td uiTableCell class="font-mono text-xs font-medium">{{ p.name }}</td>
                      <td uiTableCell class="text-xs text-muted-foreground">{{ p.kind }}</td>
                      <td uiTableCell class="font-mono text-xs">{{ p.type }}</td>
                      <td uiTableCell class="font-mono text-xs text-muted-foreground">{{ p.default }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          } @else {
            <p class="text-sm text-muted-foreground">Accepts standard HTML attributes and Tailwind classes via <code>class</code>.</p>
          }
        </section>

        <!-- Prev / Next -->
        <div class="flex items-center justify-between border-t pt-6">
          @if (prevComp(); as prev) {
            <a uiButton variant="outline" [routerLink]="['/docs/components', prev.slug]">← {{ prev.title }}</a>
          } @else {
            <span></span>
          }
          @if (nextComp(); as next) {
            <a uiButton variant="outline" [routerLink]="['/docs/components', next.slug]">{{ next.title }} →</a>
          }
        </div>
      </div>
    } @else {
      <div class="py-16 text-center space-y-3">
        <h2 class="text-xl font-semibold">Component not found</h2>
        <a uiButton routerLink="/docs/components">Back to Components</a>
      </div>
    }
  `,
})
export class ComponentDetailPage {
  private readonly route = inject(ActivatedRoute);

  protected readonly slug = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('name') ?? '')),
    { initialValue: '' }
  );

  protected readonly activeTab = signal('preview');
  protected readonly tabs = [
    { id: 'preview', label: 'Preview' },
    { id: 'code', label: 'Code' },
  ];

  protected readonly index = computed(() =>
    DOC_COMPONENTS.findIndex((c) => c.slug === this.slug())
  );

  protected readonly meta = computed(() => {
    const idx = this.index();
    return idx >= 0 ? DOC_COMPONENTS[idx] : null;
  });

  protected readonly prevComp = computed(() => {
    const idx = this.index();
    return idx > 0 ? DOC_COMPONENTS[idx - 1] : null;
  });

  protected readonly nextComp = computed(() => {
    const idx = this.index();
    return idx >= 0 && idx < DOC_COMPONENTS.length - 1 ? DOC_COMPONENTS[idx + 1] : null;
  });

  protected readonly importSnippet = computed(() => {
    const c = this.meta();
    if (!c) return '';
    return `import { ${c.symbols.join(', ')} } from '@ngx-shadcn/ui';`;
  });
}
