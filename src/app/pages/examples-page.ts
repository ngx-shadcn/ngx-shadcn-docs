import { Component, signal } from '@angular/core';
import { UiBadge, UiTabs } from '@ngx-shadcn/ui';
import { DashboardDemo } from '../demos/dashboard-demo';
import { AiChatDemo } from '../demos/ai-chat-demo';
import { TasksDemo } from '../demos/tasks-demo';
import { FormsDemo } from '../demos/forms-demo';
import { QuestionnaireDemo } from '../demos/questionnaire-demo';

@Component({
  selector: 'docs-examples-page',
  imports: [
    UiBadge, UiTabs,
    DashboardDemo, AiChatDemo, TasksDemo, FormsDemo, QuestionnaireDemo,
  ],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div class="space-y-2">
        <span uiBadge variant="secondary">Interactive Demos</span>
        <h1 class="text-3xl font-bold tracking-tight">Examples &amp; Blocks</h1>
        <p class="text-muted-foreground">
          Full-featured Angular v21 demo screens built exclusively with shadcn-ng components.
        </p>
      </div>

      <ui-tabs [tabs]="tabs" [(activeTab)]="active">
        <div class="mt-4 rounded-xl border bg-background p-4 sm:p-6 shadow-sm">
          @switch (active()) {
            @case ('dashboard') { <docs-dashboard-demo /> }
            @case ('ai-chat') { <docs-ai-chat-demo /> }
            @case ('tasks') { <docs-tasks-demo /> }
            @case ('forms') { <docs-forms-demo /> }
            @case ('questionnaire') { <docs-questionnaire-demo /> }
          }
        </div>
      </ui-tabs>
    </div>
  `,
})
export class ExamplesPage {
  protected readonly active = signal('dashboard');
  protected readonly tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'ai-chat', label: 'AI Chat' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'forms', label: 'Settings & Auth' },
    { id: 'questionnaire', label: 'Questionnaire' },
  ];
}
