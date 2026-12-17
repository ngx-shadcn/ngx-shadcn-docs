import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import {
  UiAlert,
  UiAlertDescription,
  UiAlertTitle,
  UiBadge,
  UiButton,
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardHeader,
  UiCardTitle,
  UiCodeBlock,
  UiDirectionService,
  UiSeparator,
  UiThemeService,
} from '@ngx-shadcn/ui';
import { FormsDemo } from '../demos/forms-demo';

@Component({
  selector: 'docs-guide-page',
  imports: [
    RouterLink,
    UiAlert, UiAlertDescription, UiAlertTitle, UiBadge, UiButton,
    UiCard, UiCardContent, UiCardDescription, UiCardHeader, UiCardTitle,
    UiCodeBlock, UiSeparator, FormsDemo,
  ],
  template: `
    <article class="max-w-3xl space-y-6">
      @switch (slug()) {
        @case ('introduction') {
          <div class="space-y-2">
            <span uiBadge variant="secondary">Getting Started</span>
            <h1 class="text-3xl font-bold tracking-tight">Introduction</h1>
            <p class="text-muted-foreground">
              shadcn-ng is an open-code Angular v21 port of shadcn/ui. Copy and paste accessible, Signal-native components directly into your app or consume them as a library.
            </p>
          </div>
          <ui-separator />
          <div class="grid gap-4 sm:grid-cols-2">
            <div uiCard>
              <div uiCardHeader>
                <h3 uiCardTitle>Angular v21 Signals</h3>
                <p uiCardDescription>Zero Zone.js dependency.</p>
              </div>
              <div uiCardContent class="text-sm text-muted-foreground">
                Every component uses <code>input()</code>, <code>model()</code>, <code>output()</code>, and <code>computed()</code> for fine-grained reactivity.
              </div>
            </div>
            <div uiCard>
              <div uiCardHeader>
                <h3 uiCardTitle>Tailwind CSS v4</h3>
                <p uiCardDescription>CSS-first semantic tokens.</p>
              </div>
              <div uiCardContent class="text-sm text-muted-foreground">
                Built around <code>&#64;theme inline</code> CSS variables with first-class light/dark mode, chart tokens, and RTL logical properties.
              </div>
            </div>
            <div uiCard>
              <div uiCardHeader>
                <h3 uiCardTitle>Angular Forms Native</h3>
                <p uiCardDescription>ControlValueAccessor built in.</p>
              </div>
              <div uiCardContent class="text-sm text-muted-foreground">
                Form controls work seamlessly with both <code>[(model)]</code> signals and <code>formControlName</code> / <code>[(ngModel)]</code>.
              </div>
            </div>
            <div uiCard>
              <div uiCardHeader>
                <h3 uiCardTitle>Copy-and-Own CLI</h3>
                <p uiCardDescription>Powered by registry.json.</p>
              </div>
              <div uiCardContent class="text-sm text-muted-foreground">
                Run <code>npx &#64;ngx-shadcn/ui add button dialog</code> to copy source files directly into your app with automatic dependency resolution.
              </div>
            </div>
          </div>
          <div class="pt-2">
            <a uiButton routerLink="/docs/installation">Continue to Installation →</a>
          </div>
        }

        @case ('installation') {
          <div class="space-y-2">
            <span uiBadge variant="secondary">Getting Started</span>
            <h1 class="text-3xl font-bold tracking-tight">Installation</h1>
            <p class="text-muted-foreground">Set up shadcn-ng in an Angular v21 + Tailwind CSS v4 project.</p>
          </div>
          <ui-separator />
          <div class="space-y-4">
            <h2 class="text-lg font-semibold">1. Install &#64;ngx-shadcn/ui from npm</h2>
            <ui-code-block title="Terminal" [code]="installDepsSnippet" />

            <h2 class="text-lg font-semibold">2. Install package directly</h2>
            <ui-code-block title="Terminal" code="npm i &#64;ngx-shadcn/ui" />

            <h2 class="text-lg font-semibold">3. Import Tailwind CSS v4 Theme &amp; &#64;source</h2>
            <ui-code-block title="src/styles.css" [code]="importThemeSnippet" />

            <h2 class="text-lg font-semibold">4. Enable Zoneless Bootstrap</h2>
            <ui-code-block title="src/main.ts" [code]="bootstrapSnippet" />

            <h2 class="text-lg font-semibold">5. Add your first components</h2>
            <ui-code-block title="Terminal" code="npx &#64;ngx-shadcn/ui add button card dialog data-table chart" />
          </div>
        }

        @case ('theming') {
          <div class="space-y-2">
            <span uiBadge variant="secondary">Customization</span>
            <h1 class="text-3xl font-bold tracking-tight">Theming</h1>
            <p class="text-muted-foreground">Customize colors, border radius, and dark mode live using CSS variables.</p>
          </div>
          <ui-separator />
          <div uiCard>
            <div uiCardHeader>
              <h3 uiCardTitle>Interactive Theme Playground</h3>
              <p uiCardDescription>Adjust the global border radius and theme mode right now.</p>
            </div>
            <div uiCardContent class="space-y-4">
              <div class="space-y-2">
                <div class="text-xs font-medium text-muted-foreground">Color Mode</div>
                <div class="flex gap-2">
                  <button uiButton size="sm" [variant]="theme.theme() === 'light' ? 'default' : 'outline'" (click)="theme.setTheme('light')">Light</button>
                  <button uiButton size="sm" [variant]="theme.theme() === 'dark' ? 'default' : 'outline'" (click)="theme.setTheme('dark')">Dark</button>
                  <button uiButton size="sm" [variant]="theme.theme() === 'system' ? 'default' : 'outline'" (click)="theme.setTheme('system')">System</button>
                </div>
              </div>
              <div class="space-y-2">
                <div class="text-xs font-medium text-muted-foreground">Border Radius (--radius)</div>
                <div class="flex flex-wrap gap-2">
                  @for (r of radii; track r) {
                    <button uiButton size="sm" [variant]="activeRadius() === r ? 'default' : 'outline'" (click)="setRadius(r)">
                      {{ r }}
                    </button>
                  }
                </div>
              </div>
            </div>
          </div>

          <ui-code-block title="theme.css tokens" [code]="themeSnippet" />
        }

        @case ('cli') {
          <div class="space-y-2">
            <span uiBadge variant="secondary">Tooling</span>
            <h1 class="text-3xl font-bold tracking-tight">CLI &amp; Registry</h1>
            <p class="text-muted-foreground">Copy-and-own component management backed by registry.json and components.json.</p>
          </div>
          <ui-separator />
          <div class="space-y-4">
            <ui-code-block title="CLI Commands" [code]="cliSnippet" />
            <ui-code-block title="components.json" [code]="componentsJsonSnippet" />
          </div>
        }

        @case ('direction') {
          <div class="space-y-2">
            <span uiBadge variant="secondary">Internationalization</span>
            <h1 class="text-3xl font-bold tracking-tight">Dark Mode &amp; RTL Direction</h1>
            <p class="text-muted-foreground">Switch document direction globally with UiDirectionService or scope individual subtrees with [uiDir].</p>
          </div>
          <ui-separator />
          <div class="flex flex-wrap gap-3">
            <button uiButton (click)="dir.toggle()">Toggle Global Direction (Current: {{ dir.dir().toUpperCase() }})</button>
            <button uiButton variant="outline" (click)="theme.toggle()">Toggle Dark Mode ({{ theme.theme() }})</button>
          </div>
          <div uiAlert>
            <h5 uiAlertTitle>Logical CSS Properties</h5>
            <p uiAlertDescription>Components use logical utilities (ps-*, pe-*, start-*, end-*, rtl:*) so layouts mirror cleanly in Arabic, Hebrew, and Persian.</p>
          </div>
          <ui-code-block title="direction-usage.ts" [code]="directionSnippet" />
        }

        @case ('forms') {
          <div class="space-y-2">
            <span uiBadge variant="secondary">Angular Forms</span>
            <h1 class="text-3xl font-bold tracking-tight">Angular Forms (ControlValueAccessor)</h1>
            <p class="text-muted-foreground">
              UiCheckbox, UiSwitch, UiSlider, UiRadioGroup, UiSelect, UiNativeSelect, UiCombobox, and UiInputOtp implement ControlValueAccessor natively.
            </p>
          </div>
          <ui-separator />
          <docs-forms-demo />
        }
      }
    </article>
  `,
})
export class GuidePage {
  private readonly route = inject(ActivatedRoute);
  protected readonly theme = inject(UiThemeService);
  protected readonly dir = inject(UiDirectionService);

  protected readonly slug = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('slug') ?? 'introduction')),
    { initialValue: 'introduction' }
  );

  protected readonly radii = ['0rem', '0.25rem', '0.5rem', '0.75rem', '1rem'];
  protected readonly activeRadius = signal('0.5rem');

  protected setRadius(value: string): void {
    this.activeRadius.set(value);
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--radius', value);
    }
  }

  protected readonly installDepsSnippet = 'npm i @ngx-shadcn/ui class-variance-authority clsx tailwind-merge tailwindcss @tailwindcss/postcss postcss';
  protected readonly importThemeSnippet = '@import "./theme.css";\n@source "../node_modules/@ngx-shadcn/ui";';
  protected readonly bootstrapSnippet = `import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [provideZonelessChangeDetection()],
});`;

  protected readonly themeSnippet = `:root {
  --background: hsl(0 0% 100%);
  --foreground: hsl(240 10% 3.9%);
  --primary: hsl(240 5.9% 10%);
  --chart-1: hsl(12 76% 61%);
  --radius: 0.5rem;
}`;

  protected readonly cliSnippet = `# Initialize components.json, utils, and Tailwind v4 theme
npm i @ngx-shadcn/ui

# List all 66 available components
npx @ngx-shadcn/ui list

# Add specific components (auto-resolves registry dependencies)
npx @ngx-shadcn/ui add button dialog data-table chart

# Add every component in the registry
npx @ngx-shadcn/ui add --all

# Check local modifications against the registry
npx @ngx-shadcn/ui diff button dialog`;

  protected readonly componentsJsonSnippet = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "tailwind": {
    "css": "src/styles.css",
    "cssVariables": true
  },
  "aliases": {
    "ui": "src/app/ui",
    "utils": "src/app/utils"
  }
}`;

  protected readonly directionSnippet = `import { inject } from '@angular/core';
import { UiDirectionService } from '@ngx-shadcn/ui';

readonly dir = inject(UiDirectionService);
// Switch entire document between LTR and RTL
this.dir.setDir('rtl');`;
}
