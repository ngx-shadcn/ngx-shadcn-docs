import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardHeader,
  UiCardTitle,
  UiQuestionnaire,
  UiToastService,
  type UiQuestion,
  type UiQuestionnaireAnswers,
} from '@ngx-shadcn/ui';

@Component({
  selector: 'docs-questionnaire-demo',
  imports: [
    JsonPipe,
    UiCard, UiCardContent, UiCardDescription, UiCardHeader, UiCardTitle,
    UiQuestionnaire,
  ],
  template: `
    <div class="grid gap-6 md:grid-cols-2">
      <ui-questionnaire
        [questions]="questions"
        submitLabel="Finish Onboarding"
        (submitted)="onSubmit($event)"
      />

      <div uiCard class="h-fit">
        <div uiCardHeader>
          <h3 uiCardTitle>Submitted Responses</h3>
          <p uiCardDescription>Complete the multi-step wizard to inspect the emitted payload.</p>
        </div>
        <div uiCardContent>
          @if (result(); as res) {
            <pre class="overflow-x-auto rounded-md border bg-muted/50 p-3 text-xs">{{ res | json }}</pre>
          } @else {
            <p class="text-sm text-muted-foreground">No submission yet.</p>
          }
        </div>
      </div>
    </div>
  `,
})
export class QuestionnaireDemo {
  private readonly toast = inject(UiToastService);
  protected readonly result = signal<UiQuestionnaireAnswers | null>(null);

  protected readonly questions: UiQuestion[] = [
    {
      id: 'usage',
      prompt: 'How do you plan to use shadcn-ng?',
      description: 'Choose the option that best matches your project.',
      type: 'single',
      options: ['Internal Dashboard', 'SaaS Product', 'AI / Chat Application', 'Design System'],
      required: true,
    },
    {
      id: 'features',
      prompt: 'Which features matter most to your team?',
      type: 'multiple',
      options: ['Zoneless Signals', 'Tailwind CSS v4', 'ControlValueAccessor Forms', 'RTL / Direction', 'Copy-and-Own CLI'],
      required: true,
    },
    {
      id: 'experience',
      prompt: 'Rate your Angular v21 developer experience',
      type: 'rating',
      maxRating: 5,
      required: true,
    },
    {
      id: 'notes',
      prompt: 'Any component you want next?',
      type: 'text',
    },
  ];

  protected onSubmit(answers: UiQuestionnaireAnswers): void {
    this.result.set(answers);
    this.toast.show({ title: 'Onboarding completed', description: 'Thanks for your feedback!' });
  }
}
