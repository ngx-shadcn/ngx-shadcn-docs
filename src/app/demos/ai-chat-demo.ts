import { Component, signal } from '@angular/core';
import {
  UiAttachment,
  UiBadge,
  UiBubble,
  UiButton,
  UiCodeBlock,
  UiMarker,
  UiMessage,
  UiMessageScroller,
  UiSidebar,
  UiTextarea,
  UiTraceItem,
} from '@ngx-shadcn/ui';

interface ChatMsg {
  role: 'user' | 'assistant';
  author: string;
  text: string;
  code?: string;
}

@Component({
  selector: 'docs-ai-chat-demo',
  imports: [
    UiAttachment, UiBadge, UiBubble, UiButton, UiCodeBlock,
    UiMarker, UiMessage, UiMessageScroller, UiSidebar, UiTextarea, UiTraceItem,
  ],
  template: `
    <div class="flex h-[600px] overflow-hidden rounded-xl border bg-background shadow-sm">
      <ui-sidebar [(collapsed)]="sidebarCollapsed" class="hidden md:flex">
        <div class="flex items-center justify-between mb-4">
          @if (!sidebarCollapsed()) {
            <span class="text-sm font-semibold">Agent Sessions</span>
          }
          <button uiButton variant="ghost" size="icon" (click)="sidebarCollapsed.set(!sidebarCollapsed())" aria-label="Toggle sidebar">
            {{ sidebarCollapsed() ? '→' : '←' }}
          </button>
        </div>
        @if (!sidebarCollapsed()) {
          <div class="space-y-1 text-xs">
            <div class="rounded-md bg-accent px-2.5 py-2 font-medium">Angular 21 Migration</div>
            <div class="rounded-md px-2.5 py-2 text-muted-foreground hover:bg-muted cursor-pointer">Tailwind v4 Tokens</div>
            <div class="rounded-md px-2.5 py-2 text-muted-foreground hover:bg-muted cursor-pointer">CLI Registry Spec</div>
          </div>
          <div class="mt-auto pt-4 border-t">
            <div class="text-[11px] font-medium text-muted-foreground mb-2">Live Agent Trace</div>
            <ui-trace-item title="Read workspace" status="done" description="66 components indexed" />
            <ui-trace-item title="Verify Signals API" [status]="thinking() ? 'running' : 'done'" description="input(), model(), output()" />
          </div>
        }
      </ui-sidebar>

      <div class="flex flex-1 flex-col min-w-0">
        <div class="flex items-center justify-between border-b px-4 py-3">
          <div class="flex items-center gap-2">
            <span class="font-semibold text-sm">shadcn-ng Copilot</span>
            <span uiBadge variant="secondary">Agentic UI</span>
          </div>
          <div uiBubble variant="muted" class="text-xs py-1 px-2.5">Zoneless · Signals</div>
        </div>

        <ui-message-scroller [autoScrollTrigger]="messages().length" class="flex-1">
          <ui-marker label="Today · Session Started" />

          @for (msg of messages(); track $index) {
            <ui-message [role]="msg.role" [author]="msg.author">
              <p class="whitespace-pre-line">{{ msg.text }}</p>
              @if (msg.code) {
                <div class="mt-3">
                  <ui-code-block title="example.ts" [code]="msg.code" />
                </div>
              }
            </ui-message>
          }

          @if (thinking()) {
            <div class="max-w-md rounded-lg border bg-card p-3">
              <ui-trace-item title="Thinking & composing Angular snippet..." status="running" />
            </div>
          }
        </ui-message-scroller>

        <div class="border-t p-3 space-y-2.5 bg-muted/20">
          @if (attachedFile()) {
            <ui-attachment
              [name]="attachedFile()!"
              [sizeBytes]="42810"
              status="ready"
              [removable]="true"
              (remove)="attachedFile.set(null)"
            />
          }
          <div class="flex items-end gap-2">
            <textarea
              uiTextarea
              rows="2"
              class="min-h-[44px]"
              placeholder="Ask about shadcn-ng components (e.g., 'Show me a Reactive Form')..."
              [value]="draft()"
              (input)="draft.set($any($event.target).value)"
              (keydown.enter)="onEnter($event)"
            ></textarea>
            <button uiButton (click)="send()" [disabled]="!draft().trim() || thinking()">Send</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AiChatDemo {
  protected readonly sidebarCollapsed = signal(false);
  protected readonly thinking = signal(false);
  protected readonly draft = signal('');
  protected readonly attachedFile = signal<string | null>('components-registry.json');

  protected readonly messages = signal<ChatMsg[]>([
    {
      role: 'user',
      author: 'You',
      text: 'How do I add the new Data Table and Chart components via the CLI?',
    },
    {
      role: 'assistant',
      author: 'shadcn-ng Copilot',
      text: 'Run the copy-and-own CLI from your workspace root. It automatically resolves registry dependencies and rewrites relative utility imports:',
      code: `npm i @ngx-shadcn/ui
npx @ngx-shadcn/ui add data-table chart message-scroller`,
    },
  ]);

  protected onEnter(event: Event): void {
    const ke = event as KeyboardEvent;
    if (!ke.shiftKey) {
      ke.preventDefault();
      this.send();
    }
  }

  protected send(): void {
    const prompt = this.draft().trim();
    if (!prompt || this.thinking()) return;

    this.messages.update((m) => [...m, { role: 'user', author: 'You', text: prompt }]);
    this.draft.set('');
    this.thinking.set(true);

    setTimeout(() => {
      this.messages.update((m) => [
        ...m,
        {
          role: 'assistant',
          author: 'shadcn-ng Copilot',
          text: `Here is a standalone Angular v21 snippet for "${prompt}" using shadcn-ng Signals:`,
          code: `import { UiButton, UiCard, UiToastService } from '@ngx-shadcn/ui';

// Inject services & bind signals directly
readonly open = signal(false);`,
        },
      ]);
      this.thinking.set(false);
    }, 650);
  }
}
