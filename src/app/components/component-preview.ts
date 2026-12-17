import { Component, inject, input, signal } from '@angular/core';
import {
  UiAccordionItem,
  UiAlert,
  UiAlertDescription,
  UiAlertDialog,
  UiAlertTitle,
  UiAspectRatio,
  UiAttachment,
  UiAvatar,
  UiBadge,
  UiBlockquote,
  UiBreadcrumb,
  UiBreadcrumbItem,
  UiBreadcrumbLink,
  UiBreadcrumbList,
  UiBubble,
  UiButton,
  UiButtonGroup,
  UiCalendar,
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardFooter,
  UiCardHeader,
  UiCardTitle,
  UiCarousel,
  UiChart,
  UiCheckbox,
  UiCodeBlock,
  UiCollapsible,
  UiCombobox,
  UiCommand,
  UiContextMenu,
  UiDataTable,
  UiDatePicker,
  UiDialog,
  UiDirection,
  UiDrawer,
  UiDropdownMenu,
  UiEmpty,
  UiField,
  UiFieldDescription,
  UiFieldError,
  UiH1,
  UiH2,
  UiHoverCard,
  UiInput,
  UiInputGroup,
  UiInputOtp,
  UiItem,
  UiItemActions,
  UiItemContent,
  UiItemDescription,
  UiItemGroup,
  UiItemMedia,
  UiItemSeparator,
  UiItemTitle,
  UiKbd,
  UiLabel,
  UiMarker,
  UiMenubar,
  UiMessage,
  UiMessageScroller,
  UiNativeSelect,
  UiNativeSelectOption,
  UiNavigationMenu,
  UiP,
  UiPagination,
  UiPopover,
  UiProgress,
  UiQuestionnaire,
  UiRadioGroup,
  UiResizablePanel,
  UiScrollArea,
  UiSelect,
  UiSeparator,
  UiSheet,
  UiSidebar,
  UiSkeleton,
  UiSlider,
  UiSpinner,
  UiSwitch,
  UiTable,
  UiTableBody,
  UiTableCell,
  UiTableHead,
  UiTableHeader,
  UiTableRow,
  UiTabs,
  UiTextarea,
  UiToastService,
  UiToggle,
  UiToggleGroup,
  UiTooltip,
  UiTraceItem,
  type UiChartDatum,
  type UiDataTableColumn,
  type UiQuestion,
  type UiQuestionnaireAnswers,
} from '@ngx-shadcn/ui';

interface DemoRow extends Record<string, unknown> {
  id: string;
  customer: string;
  status: string;
  amount: string;
}

@Component({
  selector: 'docs-component-preview',
  imports: [
    UiAccordionItem, UiAlert, UiAlertDescription, UiAlertDialog, UiAlertTitle,
    UiAspectRatio, UiAttachment, UiAvatar, UiBadge, UiBlockquote,
    UiBreadcrumb, UiBreadcrumbItem, UiBreadcrumbLink, UiBreadcrumbList,
    UiBubble, UiButton, UiButtonGroup, UiCalendar,
    UiCard, UiCardContent, UiCardDescription, UiCardFooter, UiCardHeader, UiCardTitle,
    UiCarousel, UiChart, UiCheckbox, UiCodeBlock, UiCollapsible, UiCombobox, UiCommand,
    UiContextMenu, UiDataTable, UiDatePicker, UiDialog, UiDirection, UiDrawer,
    UiDropdownMenu, UiEmpty, UiField, UiFieldDescription, UiFieldError,
    UiH1, UiH2, UiHoverCard, UiInput, UiInputGroup, UiInputOtp,
    UiItem, UiItemActions, UiItemContent, UiItemDescription, UiItemGroup, UiItemMedia, UiItemSeparator, UiItemTitle,
    UiKbd, UiLabel, UiMarker, UiMenubar, UiMessage, UiMessageScroller,
    UiNativeSelect, UiNativeSelectOption, UiNavigationMenu, UiP, UiPagination,
    UiPopover, UiProgress, UiQuestionnaire, UiRadioGroup, UiResizablePanel,
    UiScrollArea, UiSelect, UiSeparator, UiSheet, UiSidebar, UiSkeleton,
    UiSlider, UiSpinner, UiSwitch,
    UiTable, UiTableBody, UiTableCell, UiTableHead, UiTableHeader, UiTableRow,
    UiTabs, UiTextarea, UiToggle, UiToggleGroup, UiTooltip, UiTraceItem,
  ],
  template: `
    @switch (slug()) {
      @case ('accordion') {
        <div class="w-full max-w-md">
          <ui-accordion-item title="Is it accessible?" [defaultOpen]="true">
            Yes. It adheres to WAI-ARIA patterns with keyboard-accessible buttons.
          </ui-accordion-item>
          <ui-accordion-item title="Is it styled with Tailwind CSS v4?">
            Yes. All components use semantic CSS tokens and dark mode variables.
          </ui-accordion-item>
          <ui-accordion-item title="Does it support zoneless Angular?">
            Yes. Built natively with Angular v21 Signals.
          </ui-accordion-item>
        </div>
      }

      @case ('alert') {
        <div class="w-full max-w-lg space-y-3">
          <div uiAlert>
            <h5 uiAlertTitle>Heads up!</h5>
            <p uiAlertDescription>You can add components to your app using the copy-and-own CLI.</p>
          </div>
          <div uiAlert variant="destructive">
            <h5 uiAlertTitle>Error</h5>
            <p uiAlertDescription>Your session has expired. Please sign in again.</p>
          </div>
        </div>
      }

      @case ('alert-dialog') {
        <div>
          <button uiButton variant="destructive" (click)="alertDialogOpen.set(true)">Delete Account</button>
          <ui-alert-dialog [(open)]="alertDialogOpen">
            <h3 class="text-lg font-semibold">Are you absolutely sure?</h3>
            <p class="text-sm text-muted-foreground">This action cannot be undone and will permanently delete your account.</p>
            <div class="mt-4 flex justify-end gap-2">
              <button uiButton variant="outline" (click)="alertDialogOpen.set(false)">Cancel</button>
              <button uiButton variant="destructive" (click)="alertDialogOpen.set(false); notify('Account deleted')">Continue</button>
            </div>
          </ui-alert-dialog>
        </div>
      }

      @case ('aspect-ratio') {
        <div class="w-full max-w-md">
          <ui-aspect-ratio ratio="16 / 9">
            <div class="flex h-full w-full items-center justify-center rounded-lg border bg-muted text-sm text-muted-foreground">
              16 : 9 Responsive Frame
            </div>
          </ui-aspect-ratio>
        </div>
      }

      @case ('attachment') {
        <div class="w-full max-w-md space-y-3">
          <ui-attachment
            name="design-tokens.json"
            [sizeBytes]="184320"
            status="uploaded"
            [downloadable]="true"
            [removable]="true"
            (download)="notify('Downloading design-tokens.json')"
            (remove)="notify('Removed attachment')"
          />
          <ui-attachment
            name="demo-recording.mp4"
            [sizeBytes]="14680064"
            status="uploading"
            [progress]="64"
            [removable]="true"
          />
        </div>
      }

      @case ('avatar') {
        <div class="flex items-center gap-4">
          <ui-avatar fallback="AL" alt="Ada Lovelace" />
          <ui-avatar fallback="NG" class="h-12 w-12" />
          <ui-avatar fallback="UI" class="h-8 w-8" />
        </div>
      }

      @case ('badge') {
        <div class="flex flex-wrap items-center gap-2">
          <span uiBadge>Default</span>
          <span uiBadge variant="secondary">Secondary</span>
          <span uiBadge variant="destructive">Destructive</span>
          <span uiBadge variant="outline">Outline</span>
        </div>
      }

      @case ('breadcrumb') {
        <nav uiBreadcrumb>
          <ol uiBreadcrumbList>
            <li uiBreadcrumbItem><a uiBreadcrumbLink href="javascript:void(0)">Home</a></li>
            <li aria-hidden="true">/</li>
            <li uiBreadcrumbItem><a uiBreadcrumbLink href="javascript:void(0)">Components</a></li>
            <li aria-hidden="true">/</li>
            <li uiBreadcrumbItem class="font-medium text-foreground">Breadcrumb</li>
          </ol>
        </nav>
      }

      @case ('bubble') {
        <div class="flex flex-col gap-2">
          <div uiBubble>Hey! Have you tried shadcn-ng v2.1?</div>
          <div uiBubble variant="muted">Yes — Signals + Tailwind v4 feels super fast!</div>
        </div>
      }

      @case ('button') {
        <div class="flex flex-wrap items-center gap-2">
          <button uiButton>Default</button>
          <button uiButton variant="secondary">Secondary</button>
          <button uiButton variant="outline">Outline</button>
          <button uiButton variant="destructive">Destructive</button>
          <button uiButton variant="ghost">Ghost</button>
          <button uiButton variant="link">Link</button>
        </div>
      }

      @case ('button-group') {
        <div uiButtonGroup>
          <button uiButton variant="outline" size="sm">Day</button>
          <button uiButton variant="outline" size="sm">Week</button>
          <button uiButton variant="outline" size="sm">Month</button>
        </div>
      }

      @case ('calendar') {
        <div class="flex flex-col items-center gap-2">
          <ui-calendar monthLabel="December 2026" [totalDays]="31" [(selectedDay)]="calendarDay" />
          <span class="text-xs text-muted-foreground">Selected day: Dec {{ calendarDay() }}, 2026</span>
        </div>
      }

      @case ('card') {
        <div uiCard class="w-full max-w-sm">
          <div uiCardHeader>
            <h3 uiCardTitle>Create project</h3>
            <p uiCardDescription>Deploy your new Angular app in one click.</p>
          </div>
          <div uiCardContent class="space-y-2">
            <label uiLabel>Project Name</label>
            <input uiInput placeholder="my-shadcn-app" />
          </div>
          <div uiCardFooter class="justify-end gap-2">
            <button uiButton variant="outline" size="sm">Cancel</button>
            <button uiButton size="sm" (click)="notify('Project created!')">Deploy</button>
          </div>
        </div>
      }

      @case ('carousel') {
        <div class="w-full max-w-sm">
          <ui-carousel #car [total]="3">
            <div class="flex h-32 items-center justify-center rounded-lg border bg-muted/40 text-lg font-semibold">
              Slide {{ car.currentIndex() + 1 }} / 3
            </div>
          </ui-carousel>
        </div>
      }

      @case ('chart') {
        <div class="w-full max-w-xl space-y-3">
          <div class="flex gap-1.5">
            @for (t of chartTypes; track t) {
              <button uiButton size="sm" [variant]="chartType() === t ? 'default' : 'outline'" (click)="chartType.set(t)">
                {{ t }}
              </button>
            }
          </div>
          <ui-chart title="Quarterly Revenue ($k)" [type]="chartType()" [data]="chartData" />
        </div>
      }

      @case ('checkbox') {
        <label class="flex items-center gap-2.5 text-sm cursor-pointer">
          <ui-checkbox [(checked)]="checkboxVal" />
          <span>Accept terms and conditions ({{ checkboxVal() ? 'Checked' : 'Unchecked' }})</span>
        </label>
      }

      @case ('code-block') {
        <div class="w-full max-w-lg">
          <ui-code-block
            title="main.ts"
            [code]="'bootstrapApplication(App, {\n  providers: [provideZonelessChangeDetection()]\n});'"
          />
        </div>
      }

      @case ('collapsible') {
        <div class="w-full max-w-sm">
          <ui-collapsible [(open)]="collapsibleOpen">
            <button collapsibleTrigger uiButton variant="outline" size="sm">
              {{ collapsibleOpen() ? 'Hide' : 'Show' }} 3 repositories
            </button>
            <div class="mt-2 space-y-1.5 text-sm">
              <div class="rounded-md border px-3 py-2 font-mono text-xs">&#64;qaashah/shadcn-ng</div>
              <div class="rounded-md border px-3 py-2 font-mono text-xs">&#64;angular/core</div>
              <div class="rounded-md border px-3 py-2 font-mono text-xs">tailwindcss</div>
            </div>
          </ui-collapsible>
        </div>
      }

      @case ('combobox') {
        <div class="w-full max-w-xs space-y-2">
          <ui-combobox [options]="frameworkOptions" [(value)]="comboboxVal" placeholder="Search framework..." />
          <div class="text-xs text-muted-foreground">Selected: {{ comboboxVal() || 'none' }}</div>
        </div>
      }

      @case ('command') {
        <div class="w-full max-w-md">
          <ui-command [(search)]="commandQuery" placeholder="Type a command...">
            <div class="px-2 py-1 text-xs font-medium text-muted-foreground">Suggestions</div>
            @for (cmd of filteredCommands(); track cmd) {
              <button
                type="button"
                class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer"
                (click)="notify('Executed: ' + cmd)"
              >
                {{ cmd }}
              </button>
            }
          </ui-command>
        </div>
      }

      @case ('context-menu') {
        <ui-context-menu>
          <div contextTrigger class="flex h-32 w-64 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
            Right-click inside this box
          </div>
          <button type="button" class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer" (click)="notify('Back')">Back</button>
          <button type="button" class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer" (click)="notify('Reload')">Reload</button>
          <button type="button" class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer" (click)="notify('Inspect')">Inspect</button>
        </ui-context-menu>
      }

      @case ('data-table') {
        <div class="w-full">
          <ui-data-table
            [data]="tableRows"
            [columns]="tableColumns"
            [selectable]="true"
            [pageSize]="3"
            (rowClick)="notify('Clicked ' + $event.id)"
          />
        </div>
      }

      @case ('date-picker') {
        <div class="flex flex-col items-center gap-2">
          <ui-date-picker [(value)]="dateVal" label="Pick a date" />
          <span class="text-xs text-muted-foreground">Value: {{ dateVal() || 'Not set' }}</span>
        </div>
      }

      @case ('dialog') {
        <div>
          <button uiButton (click)="dialogOpen.set(true)">Open Dialog</button>
          <ui-dialog [(open)]="dialogOpen">
            <h3 class="text-lg font-semibold">Edit Profile</h3>
            <p class="text-sm text-muted-foreground">Press Escape or click outside to dismiss.</p>
            <div uiField class="mt-2">
              <label uiLabel>Display Name</label>
              <input uiInput value="Ada Lovelace" />
            </div>
            <div class="mt-4 flex justify-end">
              <button uiButton (click)="dialogOpen.set(false); notify('Profile saved')">Save</button>
            </div>
          </ui-dialog>
        </div>
      }

      @case ('direction') {
        <div class="w-full max-w-md space-y-3">
          <div class="flex gap-2">
            <button uiButton size="sm" [variant]="demoDir() === 'ltr' ? 'default' : 'outline'" (click)="demoDir.set('ltr')">LTR</button>
            <button uiButton size="sm" [variant]="demoDir() === 'rtl' ? 'default' : 'outline'" (click)="demoDir.set('rtl')">RTL</button>
          </div>
          <div [uiDir]="demoDir()" class="rounded-lg border p-4 text-sm space-y-1">
            <div class="font-semibold">{{ demoDir() === 'rtl' ? 'مرحباً بكم في shadcn-ng' : 'Welcome to shadcn-ng' }}</div>
            <p class="text-muted-foreground">
              {{ demoDir() === 'rtl' ? 'يدعم المكون التبديل الفوري بين الاتجاهين باستخدام Angular Signals.' : 'Scoped RTL/LTR containers work out of the box with logical CSS properties.' }}
            </p>
          </div>
        </div>
      }

      @case ('drawer') {
        <div>
          <button uiButton variant="outline" (click)="drawerOpen.set(true)">Open Drawer</button>
          <ui-drawer [(open)]="drawerOpen">
            <h3 class="text-lg font-semibold">Daily Goal</h3>
            <p class="text-sm text-muted-foreground">Adjust your target and press Escape or click backdrop to close.</p>
            <div class="mt-4 flex justify-end">
              <button uiButton (click)="drawerOpen.set(false)">Done</button>
            </div>
          </ui-drawer>
        </div>
      }

      @case ('dropdown-menu') {
        <ui-dropdown-menu align="start">
          <button dropdownTrigger uiButton variant="outline">Open Menu ▾</button>
          <button type="button" class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer" (click)="notify('Profile')">Profile</button>
          <button type="button" class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer" (click)="notify('Billing')">Billing</button>
          <button type="button" class="block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent cursor-pointer" (click)="notify('Signed out')">Log out</button>
        </ui-dropdown-menu>
      }

      @case ('empty') {
        <div class="w-full max-w-md">
          <ui-empty title="No deployments found" description="Connect a Git repository to trigger your first build.">
            <button uiButton size="sm" (click)="notify('Connecting repo...')">Connect Repo</button>
          </ui-empty>
        </div>
      }

      @case ('field') {
        <div uiField class="w-full max-w-sm">
          <label uiLabel for="demo-email">Email</label>
          <input uiInput id="demo-email" type="email" placeholder="you@example.com" />
          <span uiFieldDescription>We'll never share your email with anyone else.</span>
          <span uiFieldError>Please enter a valid work email.</span>
        </div>
      }

      @case ('hover-card') {
        <ui-hover-card>
          <span hoverTrigger class="text-sm font-medium underline underline-offset-4 cursor-pointer">&#64;shadcn-ng</span>
          <div class="space-y-1">
            <h4 class="text-sm font-semibold">shadcn-ng</h4>
            <p class="text-xs text-muted-foreground">66 standalone Angular v21 components with Signals & Tailwind CSS v4.</p>
          </div>
        </ui-hover-card>
      }

      @case ('input') {
        <input uiInput type="email" placeholder="name@example.com" class="max-w-sm" />
      }

      @case ('input-group') {
        <div uiInputGroup class="max-w-sm">
          <span class="flex h-9 items-center border-r bg-muted/40 px-3 text-xs text-muted-foreground">https://</span>
          <input class="h-9 flex-1 bg-transparent px-3 text-sm outline-none" placeholder="shadcn-ng.dev" />
        </div>
      }

      @case ('input-otp') {
        <div class="flex flex-col items-center gap-2">
          <ui-input-otp [length]="6" [(value)]="otpVal" />
          <span class="text-xs text-muted-foreground">OTP Value: {{ otpVal() || '—' }}</span>
        </div>
      }

      @case ('item') {
        <div uiItemGroup class="w-full max-w-md rounded-lg border">
          <div uiItem>
            <div uiItemMedia variant="icon">⚡</div>
            <div uiItemContent>
              <div uiItemTitle>Zoneless Signals</div>
              <p uiItemDescription>Fine-grained change detection without Zone.js.</p>
            </div>
            <div uiItemActions>
              <button uiButton size="sm" variant="outline">Docs</button>
            </div>
          </div>
          <div uiItemSeparator></div>
          <div uiItem>
            <div uiItemMedia variant="icon">🎨</div>
            <div uiItemContent>
              <div uiItemTitle>Tailwind CSS v4</div>
              <p uiItemDescription>Semantic CSS variable theming with dark mode.</p>
            </div>
            <div uiItemActions>
              <button uiButton size="sm" variant="outline">Theme</button>
            </div>
          </div>
        </div>
      }

      @case ('kbd') {
        <p class="text-sm text-muted-foreground">
          Press <kbd uiKbd>⌘</kbd> + <kbd uiKbd>K</kbd> to open the command palette.
        </p>
      }

      @case ('label') {
        <div class="flex items-center gap-2">
          <ui-checkbox [(checked)]="checkboxVal" />
          <label uiLabel>Subscribe to release updates</label>
        </div>
      }

      @case ('marker') {
        <div class="w-full max-w-md">
          <ui-marker label="Today · 9:41 AM" />
        </div>
      }

      @case ('menubar') {
        <div uiMenubar>
          <button uiButton variant="ghost" size="sm">File</button>
          <button uiButton variant="ghost" size="sm">Edit</button>
          <button uiButton variant="ghost" size="sm">View</button>
          <button uiButton variant="ghost" size="sm">Help</button>
        </div>
      }

      @case ('message') {
        <div class="w-full max-w-md space-y-3">
          <ui-message role="user" author="You">Generate a data table in Angular 21.</ui-message>
          <ui-message role="assistant" author="Assistant">Use &lt;ui-data-table&gt; with [data] and [columns] inputs.</ui-message>
        </div>
      }

      @case ('message-scroller') {
        <div class="w-full max-w-md space-y-2">
          <ui-message-scroller [autoScrollTrigger]="scrollerMsgs().length" class="h-44 rounded-lg border">
            @for (m of scrollerMsgs(); track $index) {
              <ui-message [role]="m.role">{{ m.text }}</ui-message>
            }
          </ui-message-scroller>
          <button uiButton size="sm" variant="outline" (click)="appendScrollerMessage()">+ Append Message</button>
        </div>
      }

      @case ('native-select') {
        <div class="w-full max-w-xs space-y-2">
          <ui-native-select [(value)]="nativeSelectVal">
            <option uiNativeSelectOption value="admin">Admin</option>
            <option uiNativeSelectOption value="editor">Editor</option>
            <option uiNativeSelectOption value="viewer">Viewer</option>
          </ui-native-select>
          <span class="text-xs text-muted-foreground">Role: {{ nativeSelectVal() }}</span>
        </div>
      }

      @case ('navigation-menu') {
        <nav uiNavigationMenu>
          <button uiButton variant="ghost" size="sm">Getting Started</button>
          <button uiButton variant="ghost" size="sm">Components</button>
          <button uiButton variant="ghost" size="sm">Examples</button>
        </nav>
      }

      @case ('pagination') {
        <ui-pagination [(page)]="pageVal" [totalPages]="8" />
      }

      @case ('popover') {
        <ui-popover align="center">
          <button popoverTrigger uiButton variant="outline">Open Popover</button>
          <div class="space-y-1.5">
            <h4 class="text-sm font-semibold">Layer Dimensions</h4>
            <p class="text-xs text-muted-foreground">Set width and height for the selected element.</p>
          </div>
        </ui-popover>
      }

      @case ('progress') {
        <div class="w-full max-w-sm space-y-2">
          <ui-progress [value]="progressVal()" />
          <div class="flex gap-2">
            <button uiButton size="sm" variant="outline" (click)="progressVal.set(Math.max(0, progressVal() - 15))">-15%</button>
            <button uiButton size="sm" variant="outline" (click)="progressVal.set(Math.min(100, progressVal() + 15))">+15%</button>
          </div>
        </div>
      }

      @case ('questionnaire') {
        <div class="w-full max-w-md">
          <ui-questionnaire [questions]="sampleQuestions" (submitted)="onQuestionnaireSubmit($event)" />
        </div>
      }

      @case ('radio-group') {
        <div class="space-y-2">
          <ui-radio-group name="demo-plan" [options]="planOptions" [(value)]="radioVal" />
          <span class="text-xs text-muted-foreground">Selected plan: {{ radioVal() }}</span>
        </div>
      }

      @case ('resizable') {
        <div uiResizablePanel class="h-28 w-64 text-sm text-muted-foreground">
          Drag bottom-right handle to resize.
        </div>
      }

      @case ('scroll-area') {
        <div uiScrollArea [fade]="true" class="h-36 w-64 rounded-md border p-3 text-sm space-y-2">
          @for (n of [1, 2, 3, 4, 5, 6, 7, 8]; track n) {
            <div class="border-b pb-1">v2.1.{{ n }} — Release note item</div>
          }
        </div>
      }

      @case ('select') {
        <div class="w-full max-w-xs space-y-2">
          <ui-select placeholder="Select a fruit" [options]="fruitOptions" [(value)]="selectVal" />
          <span class="text-xs text-muted-foreground">Value: {{ selectVal() || 'none' }}</span>
        </div>
      }

      @case ('separator') {
        <div class="w-full max-w-sm space-y-2">
          <div class="text-sm font-medium">shadcn-ng</div>
          <ui-separator />
          <div class="flex h-5 items-center gap-3 text-xs text-muted-foreground">
            <span>Docs</span>
            <ui-separator orientation="vertical" />
            <span>Components</span>
            <ui-separator orientation="vertical" />
            <span>GitHub</span>
          </div>
        </div>
      }

      @case ('sheet') {
        <div class="flex gap-2">
          <button uiButton variant="outline" (click)="sheetSide.set('right'); sheetOpen.set(true)">Right Sheet</button>
          <button uiButton variant="outline" (click)="sheetSide.set('left'); sheetOpen.set(true)">Left Sheet</button>
          <ui-sheet [(open)]="sheetOpen" [side]="sheetSide()">
            <h3 class="text-lg font-semibold">Workspace Settings</h3>
            <p class="mt-1 text-sm text-muted-foreground">Press Escape or click outside to close.</p>
          </ui-sheet>
        </div>
      }

      @case ('sidebar') {
        <div class="h-44 w-full max-w-md overflow-hidden rounded-lg border flex">
          <ui-sidebar [(collapsed)]="sidebarCollapsed">
            <button uiButton size="sm" variant="ghost" (click)="sidebarCollapsed.set(!sidebarCollapsed())">
              {{ sidebarCollapsed() ? '→' : '← Collapse' }}
            </button>
          </ui-sidebar>
          <div class="flex-1 p-4 text-sm text-muted-foreground">Main content area</div>
        </div>
      }

      @case ('skeleton') {
        <div class="flex items-center space-x-4">
          <ui-skeleton class="h-12 w-12 rounded-full" />
          <div class="space-y-2">
            <ui-skeleton class="h-4 w-[220px]" />
            <ui-skeleton class="h-4 w-[160px]" />
          </div>
        </div>
      }

      @case ('slider') {
        <div class="w-full max-w-sm space-y-2">
          <ui-slider [(value)]="sliderVal" [min]="0" [max]="100" />
          <div class="text-xs text-muted-foreground">Volume: {{ sliderVal() }}%</div>
        </div>
      }

      @case ('spinner') {
        <div class="flex items-center gap-4">
          <ui-spinner />
          <ui-spinner class="h-6 w-6 text-primary" />
          <span class="text-sm text-muted-foreground">Loading...</span>
        </div>
      }

      @case ('switch') {
        <label class="flex items-center gap-2.5 text-sm cursor-pointer">
          <ui-switch [(checked)]="switchVal" />
          <span>Airplane Mode ({{ switchVal() ? 'On' : 'Off' }})</span>
        </label>
      }

      @case ('table') {
        <div class="w-full max-w-lg rounded-md border">
          <table uiTable>
            <thead uiTableHeader>
              <tr uiTableRow>
                <th uiTableHead>Invoice</th>
                <th uiTableHead>Status</th>
                <th uiTableHead class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody uiTableBody>
              <tr uiTableRow><td uiTableCell>INV-001</td><td uiTableCell>Paid</td><td uiTableCell class="text-right">$250.00</td></tr>
              <tr uiTableRow><td uiTableCell>INV-002</td><td uiTableCell>Pending</td><td uiTableCell class="text-right">$150.00</td></tr>
            </tbody>
          </table>
        </div>
      }

      @case ('tabs') {
        <div class="w-full max-w-md">
          <ui-tabs [tabs]="[{ id: 'account', label: 'Account' }, { id: 'password', label: 'Password' }]" [(activeTab)]="tabVal">
            <div class="rounded-md border p-4 text-sm text-muted-foreground">
              Currently viewing <strong>{{ tabVal() }}</strong> settings.
            </div>
          </ui-tabs>
        </div>
      }

      @case ('textarea') {
        <textarea uiTextarea [autosize]="true" placeholder="Type your message here (autosizes as you type)..." class="max-w-md"></textarea>
      }

      @case ('toast') {
        <div class="flex gap-2">
          <button uiButton variant="outline" (click)="notify('Event scheduled for Friday at 10:00 AM')">Show Toast</button>
          <button uiButton variant="destructive" (click)="notifyError('Something went wrong')">Destructive Toast</button>
        </div>
      }

      @case ('toggle') {
        <ui-toggle [(pressed)]="toggleVal"><strong>Bold</strong></ui-toggle>
      }

      @case ('toggle-group') {
        <div uiToggleGroup>
          <ui-toggle>B</ui-toggle>
          <ui-toggle>I</ui-toggle>
          <ui-toggle>U</ui-toggle>
        </div>
      }

      @case ('tooltip') {
        <ui-tooltip content="Add to library">
          <button uiButton variant="outline">Hover or focus me</button>
        </ui-tooltip>
      }

      @case ('trace') {
        <div class="w-full max-w-md rounded-lg border p-3">
          <ui-trace-item title="Read repository files" status="done" description="Scanned 66 components" />
          <ui-trace-item title="Generating documentation" status="running" description="Streaming interactive previews..." />
          <ui-trace-item title="Publish bundle" status="pending" />
        </div>
      }

      @case ('typography') {
        <div class="max-w-lg space-y-2">
          <h1 uiH1 class="text-2xl lg:text-3xl">The Joke Tax Chronicles</h1>
          <h2 uiH2 class="text-xl">The People of the Kingdom</h2>
          <p uiP>Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne.</p>
          <blockquote uiBlockquote>"After all, everyone enjoys a good joke, so it's only fair that they should pay for the privilege."</blockquote>
        </div>
      }
    }
  `,
})
export class ComponentPreview {
  private readonly toast = inject(UiToastService);
  protected readonly Math = Math;

  readonly slug = input.required<string>();

  protected readonly alertDialogOpen = signal(false);
  protected readonly dialogOpen = signal(false);
  protected readonly drawerOpen = signal(false);
  protected readonly sheetOpen = signal(false);
  protected readonly sheetSide = signal<'left' | 'right'>('right');
  protected readonly sidebarCollapsed = signal(false);
  protected readonly calendarDay = signal(17);
  protected readonly checkboxVal = signal(true);
  protected readonly switchVal = signal(true);
  protected readonly collapsibleOpen = signal(false);
  protected readonly comboboxVal = signal('angular');
  protected readonly commandQuery = signal('');
  protected readonly dateVal = signal('2026-12-17');
  protected readonly demoDir = signal<'ltr' | 'rtl'>('rtl');
  protected readonly otpVal = signal('123');
  protected readonly nativeSelectVal = signal('admin');
  protected readonly pageVal = signal(1);
  protected readonly progressVal = signal(66);
  protected readonly radioVal = signal('pro');
  protected readonly selectVal = signal('apple');
  protected readonly sliderVal = signal(60);
  protected readonly tabVal = signal('account');
  protected readonly toggleVal = signal(true);
  protected readonly chartType = signal<'bar' | 'line' | 'area' | 'donut'>('bar');

  protected readonly chartTypes: Array<'bar' | 'line' | 'area' | 'donut'> = ['bar', 'line', 'area', 'donut'];

  protected readonly chartData: UiChartDatum[] = [
    { label: 'Q1', value: 45 },
    { label: 'Q2', value: 72 },
    { label: 'Q3', value: 64 },
    { label: 'Q4', value: 96 },
  ];

  protected readonly frameworkOptions = [
    { value: 'angular', label: 'Angular 21' },
    { value: 'signals', label: 'Angular Signals' },
    { value: 'tailwind', label: 'Tailwind CSS v4' },
    { value: 'vitest', label: 'Vitest' },
  ];

  protected readonly fruitOptions = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'orange', label: 'Orange' },
  ];

  protected readonly planOptions = [
    { value: 'free', label: 'Free — $0/mo' },
    { value: 'pro', label: 'Pro — $19/mo' },
    { value: 'enterprise', label: 'Enterprise — Custom' },
  ];

  protected readonly tableColumns: UiDataTableColumn<DemoRow>[] = [
    { key: 'id', header: 'Invoice', sortable: true },
    { key: 'customer', header: 'Customer', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
    { key: 'amount', header: 'Amount', align: 'right', sortable: true },
  ];

  protected readonly tableRows: DemoRow[] = [
    { id: 'INV-001', customer: 'Olivia Martin', status: 'Paid', amount: '$250.00' },
    { id: 'INV-002', customer: 'Jackson Lee', status: 'Pending', amount: '$150.00' },
    { id: 'INV-003', customer: 'Isabella Nguyen', status: 'Paid', amount: '$350.00' },
    { id: 'INV-004', customer: 'William Kim', status: 'Unpaid', amount: '$450.00' },
  ];

  protected readonly sampleQuestions: UiQuestion[] = [
    { id: 'role', prompt: 'What is your primary role?', type: 'single', options: ['Frontend Engineer', 'Full-Stack Engineer', 'UI Designer'], required: true },
    { id: 'rating', prompt: 'How do you rate Angular Signals?', type: 'rating', maxRating: 5, required: true },
  ];

  protected readonly scrollerMsgs = signal<Array<{ role: 'user' | 'assistant'; text: string }>>([
    { role: 'user', text: 'Hey! Show me the message scroller.' },
    { role: 'assistant', text: 'Click the button below to append messages and watch auto-scroll.' },
  ]);

  private readonly allCommands = ['Calendar', 'Search Components', 'Toggle Dark Mode', 'Open Settings', 'Copy CLI Command'];

  protected filteredCommands(): string[] {
    const q = this.commandQuery().toLowerCase();
    return this.allCommands.filter((c) => c.toLowerCase().includes(q));
  }

  protected appendScrollerMessage(): void {
    const idx = this.scrollerMsgs().length + 1;
    this.scrollerMsgs.update((list) => [
      ...list,
      { role: idx % 2 === 0 ? 'assistant' : 'user', text: `Live message #${idx} streamed at ${new Date().toLocaleTimeString()}` },
    ]);
  }

  protected onQuestionnaireSubmit(answers: UiQuestionnaireAnswers): void {
    this.toast.show({ title: 'Questionnaire submitted', description: JSON.stringify(answers) });
  }

  protected notify(title: string): void {
    this.toast.show({ title });
  }

  protected notifyError(title: string): void {
    this.toast.show({ title, variant: 'destructive' });
  }
}
