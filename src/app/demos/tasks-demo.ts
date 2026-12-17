import { Component, inject, signal } from '@angular/core';
import {
  UiBadge,
  UiButton,
  UiDataTable,
  UiDialog,
  UiField,
  UiInput,
  UiLabel,
  UiSelect,
  UiToastService,
  type UiDataTableColumn,
} from '@ngx-shadcn/ui';

interface TaskRow extends Record<string, unknown> {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignee: string;
}

@Component({
  selector: 'docs-tasks-demo',
  imports: [
    UiBadge, UiButton, UiDataTable, UiDialog,
    UiField, UiInput, UiLabel, UiSelect,
  ],
  template: `
    <div class="space-y-4">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-2xl font-bold tracking-tight">Tasks</h2>
          <p class="text-sm text-muted-foreground">Manage issues with sorting, filtering, selection, and modal creation.</p>
        </div>
        <div class="flex items-center gap-2">
          @if (selected().length > 0) {
            <span uiBadge variant="secondary">{{ selected().length }} selected</span>
            <button uiButton variant="destructive" size="sm" (click)="deleteSelected()">Delete Selected</button>
          }
          <button uiButton size="sm" (click)="createOpen.set(true)">+ New Task</button>
        </div>
      </div>

      <ui-data-table
        [data]="tasks()"
        [columns]="columns"
        [selectable]="true"
        [pageSize]="6"
        searchPlaceholder="Filter tasks by ID, title, or status..."
        (selectionChange)="selected.set($event)"
        (rowClick)="toast.show({ title: $event.id, description: $event.title })"
      />

      <ui-dialog [(open)]="createOpen">
        <h3 class="text-lg font-semibold">Create New Task</h3>
        <p class="text-sm text-muted-foreground">Add an item directly to the Signal-backed data table.</p>
        <div class="mt-3 space-y-3">
          <div uiField>
            <label uiLabel>Title</label>
            <input uiInput [value]="newTitle()" (input)="newTitle.set($any($event.target).value)" placeholder="e.g. Add keyboard navigation to Menubar" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div uiField>
              <label uiLabel>Status</label>
              <ui-select [options]="statusOptions" [(value)]="newStatus" />
            </div>
            <div uiField>
              <label uiLabel>Priority</label>
              <ui-select [options]="priorityOptions" [(value)]="newPriority" />
            </div>
          </div>
        </div>
        <div class="mt-5 flex justify-end gap-2">
          <button uiButton variant="outline" (click)="createOpen.set(false)">Cancel</button>
          <button uiButton (click)="addTask()" [disabled]="!newTitle().trim()">Create</button>
        </div>
      </ui-dialog>
    </div>
  `,
})
export class TasksDemo {
  protected readonly toast = inject(UiToastService);
  protected readonly createOpen = signal(false);
  protected readonly newTitle = signal('');
  protected readonly newStatus = signal('Todo');
  protected readonly newPriority = signal('Medium');
  protected readonly selected = signal<TaskRow[]>([]);

  protected readonly statusOptions = [
    { value: 'Todo', label: 'Todo' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Done', label: 'Done' },
  ];

  protected readonly priorityOptions = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
  ];

  protected readonly columns: UiDataTableColumn<TaskRow>[] = [
    { key: 'id', header: 'Task', sortable: true },
    { key: 'title', header: 'Title', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
    { key: 'priority', header: 'Priority', sortable: true },
    { key: 'assignee', header: 'Assignee', sortable: true },
  ];

  protected readonly tasks = signal<TaskRow[]>([
    { id: 'TASK-8782', title: 'Implement ControlValueAccessor across form inputs', status: 'Done', priority: 'High', assignee: 'Ada L.' },
    { id: 'TASK-7878', title: 'Add SVG chart variants with CSS theme tokens', status: 'Done', priority: 'High', assignee: 'Grace H.' },
    { id: 'TASK-7839', title: 'Wire Escape key and click-outside on overlays', status: 'Done', priority: 'Medium', assignee: 'Linus T.' },
    { id: 'TASK-5562', title: 'Build interactive docs site with live previews', status: 'In Progress', priority: 'High', assignee: 'Qaashah' },
    { id: 'TASK-8686', title: 'Add RTL/LTR Direction service and directive', status: 'Done', priority: 'Medium', assignee: 'Ada L.' },
    { id: 'TASK-1280', title: 'Publish shadcn-ng v2.1.0 to npm registry', status: 'Todo', priority: 'Low', assignee: 'Qaashah' },
  ]);

  protected addTask(): void {
    const title = this.newTitle().trim();
    if (!title) return;
    const id = `TASK-${Math.floor(1000 + Math.random() * 9000)}`;
    this.tasks.update((list) => [
      { id, title, status: this.newStatus(), priority: this.newPriority(), assignee: 'You' },
      ...list,
    ]);
    this.newTitle.set('');
    this.createOpen.set(false);
    this.toast.show({ title: 'Task created', description: `${id}: ${title}` });
  }

  protected deleteSelected(): void {
    const toRemove = new Set(this.selected());
    this.tasks.update((list) => list.filter((t) => !toRemove.has(t)));
    this.selected.set([]);
    this.toast.show({ title: 'Tasks removed', variant: 'destructive' });
  }
}
