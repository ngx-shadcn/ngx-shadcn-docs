import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiBadge, UiButton, UiTabs } from '@ngx-shadcn/ui';
import { DOC_COMPONENTS } from '../data/components-registry';
import { DashboardDemo } from '../demos/dashboard-demo';
import { AiChatDemo } from '../demos/ai-chat-demo';
import { TasksDemo } from '../demos/tasks-demo';
import { FormsDemo } from '../demos/forms-demo';
import { QuestionnaireDemo } from '../demos/questionnaire-demo';

@Component({
  selector: 'docs-home-page',
  imports: [
    RouterLink, UiBadge, UiButton, UiTabs,
    DashboardDemo, AiChatDemo, TasksDemo, FormsDemo, QuestionnaireDemo,
  ],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <!-- Hero -->
      <section class="mx-auto max-w-3xl text-center space-y-5 py-6">
        <a routerLink="/docs/components" class="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium hover:bg-muted transition-colors">
          <span uiBadge class="rounded-full px-2 py-0 text-[10px]">v2.1.0</span>
          <span>Now with {{ componentCount }} components, CVA Forms &amp; SVG Charts →</span>
        </a>

        <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Build your Angular component library
        </h1>

        <p class="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
          Beautifully designed Angular v21 components built with Signals, ControlValueAccessor, and Tailwind CSS v4.
          Accessible. Customizable. Open Source. Open Code.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a uiButton routerLink="/docs/introduction" size="lg">Get Started</a>
          <a uiButton routerLink="/docs/components" variant="outline" size="lg">Browse {{ componentCount }} Components</a>
        </div>
      </section>

      <!-- Live Interactive Examples Showcase (like ui.shadcn.com) -->
      <section class="mt-10">
        <ui-tabs [tabs]="demoTabs" [(activeTab)]="activeDemo">
          <div class="mt-4 rounded-xl border bg-background p-4 sm:p-6 shadow-sm">
            @switch (activeDemo()) {
              @case ('dashboard') { <docs-dashboard-demo /> }
              @case ('ai-chat') { <docs-ai-chat-demo /> }
              @case ('tasks') { <docs-tasks-demo /> }
              @case ('forms') { <docs-forms-demo /> }
              @case ('questionnaire') { <docs-questionnaire-demo /> }
            }
          </div>
        </ui-tabs>
      </section>
    </div>
  `,
})
export class HomePage {
  protected readonly componentCount = DOC_COMPONENTS.length;
  protected readonly activeDemo = signal('dashboard');

  protected readonly demoTabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'ai-chat', label: 'AI Chat' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'forms', label: 'Forms & Auth' },
    { id: 'questionnaire', label: 'Questionnaire' },
  ];
}
