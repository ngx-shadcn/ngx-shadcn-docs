export interface DocProp {
  owner: string;
  name: string;
  kind: string;
  type: string;
  default: string;
}

export interface DocComponentMeta {
  slug: string;
  title: string;
  category: string;
  description: string;
  isNew: boolean;
  selectors: string[];
  symbols: string[];
  props: DocProp[];
  code: string;
}

export const DOC_CATEGORIES = [
  'Forms & Inputs',
  'Layout & Navigation',
  'Overlays & Menus',
  'Data & Feedback',
  'Chat & Agentic AI',
  'Typography & Utilities',
] as const;

export const DOC_COMPONENTS: DocComponentMeta[] = [
  {
    "slug": "accordion",
    "title": "Accordion",
    "category": "Layout & Navigation",
    "description": "A vertically stacked set of interactive headings that each reveal a section of content.",
    "isNew": false,
    "selectors": [
      "ui-accordion-item"
    ],
    "symbols": [
      "UiAccordionItem"
    ],
    "props": [
      {
        "owner": "UiAccordionItem",
        "name": "title",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiAccordionItem",
        "name": "defaultOpen",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      }
    ],
    "code": "<ui-accordion-item title=\"Is it accessible?\" [defaultOpen]=\"true\">\n  Yes. It uses semantic buttons and aria-expanded attributes.\n</ui-accordion-item>\n<ui-accordion-item title=\"Is it zoneless?\">\n  Yes. Built natively with Angular v21 Signals.\n</ui-accordion-item>"
  },
  {
    "slug": "alert",
    "title": "Alert",
    "category": "Data & Feedback",
    "description": "Displays a callout for user attention with default and destructive variants.",
    "isNew": false,
    "selectors": [
      "[uiAlert]",
      "[uiAlertTitle]",
      "[uiAlertDescription]"
    ],
    "symbols": [
      "UiAlert",
      "UiAlertTitle",
      "UiAlertDescription"
    ],
    "props": [
      {
        "owner": "UiAlert",
        "name": "variant",
        "kind": "input",
        "type": "AlertVariants['variant']",
        "default": "'default'"
      },
      {
        "owner": "UiAlert",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiAlertTitle",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiAlertDescription",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiAlert>\n  <h5 uiAlertTitle>Heads up!</h5>\n  <p uiAlertDescription>You can add components to your app using the CLI.</p>\n</div>"
  },
  {
    "slug": "alert-dialog",
    "title": "Alert Dialog",
    "category": "Overlays & Menus",
    "description": "A modal dialog that interrupts the user with important content and expects a response.",
    "isNew": false,
    "selectors": [
      "ui-alert-dialog"
    ],
    "symbols": [
      "UiAlertDialog"
    ],
    "props": [
      {
        "owner": "UiAlertDialog",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiAlertDialog",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<button uiButton variant=\"destructive\" (click)=\"open.set(true)\">Delete Account</button>\n<ui-alert-dialog [(open)]=\"open\">\n  <h3 class=\"text-lg font-semibold\">Are you absolutely sure?</h3>\n  <p class=\"text-sm text-muted-foreground\">This action cannot be undone.</p>\n  <div class=\"flex justify-end gap-2 mt-4\">\n    <button uiButton variant=\"outline\" (click)=\"open.set(false)\">Cancel</button>\n    <button uiButton variant=\"destructive\" (click)=\"open.set(false)\">Continue</button>\n  </div>\n</ui-alert-dialog>"
  },
  {
    "slug": "aspect-ratio",
    "title": "Aspect Ratio",
    "category": "Layout & Navigation",
    "description": "Displays content within a desired ratio.",
    "isNew": false,
    "selectors": [
      "ui-aspect-ratio"
    ],
    "symbols": [
      "UiAspectRatio"
    ],
    "props": [
      {
        "owner": "UiAspectRatio",
        "name": "ratio",
        "kind": "input",
        "type": "string",
        "default": "'16 / 9'"
      }
    ],
    "code": "<ui-aspect-ratio ratio=\"16 / 9\" class=\"rounded-md bg-muted\">\n  <div class=\"flex h-full items-center justify-center text-sm text-muted-foreground\">16 : 9 Media</div>\n</ui-aspect-ratio>"
  },
  {
    "slug": "attachment",
    "title": "Attachment",
    "category": "Chat & Agentic AI",
    "description": "Displays file and media attachments with preview, file size, upload progress, and download/remove actions.",
    "isNew": true,
    "selectors": [
      "ui-attachment"
    ],
    "symbols": [
      "UiAttachment"
    ],
    "props": [
      {
        "owner": "UiAttachment",
        "name": "name",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiAttachment",
        "name": "sizeBytes",
        "kind": "input",
        "type": "number | null",
        "default": "null"
      },
      {
        "owner": "UiAttachment",
        "name": "previewUrl",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiAttachment",
        "name": "status",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiAttachment",
        "name": "progress",
        "kind": "input",
        "type": "number | null",
        "default": "null"
      },
      {
        "owner": "UiAttachment",
        "name": "removable",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiAttachment",
        "name": "downloadable",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiAttachment",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiAttachment",
        "name": "remove",
        "kind": "output",
        "type": "void",
        "default": "\u2014"
      },
      {
        "owner": "UiAttachment",
        "name": "download",
        "kind": "output",
        "type": "void",
        "default": "\u2014"
      }
    ],
    "code": "<ui-attachment\n  name=\"architecture-spec.pdf\"\n  [sizeBytes]=\"2485120\"\n  status=\"uploaded\"\n  [downloadable]=\"true\"\n  [removable]=\"true\"\n  (download)=\"onDownload()\"\n  (remove)=\"onRemove()\"\n/>"
  },
  {
    "slug": "avatar",
    "title": "Avatar",
    "category": "Data & Feedback",
    "description": "An image element with an automatic initials fallback for representing a user.",
    "isNew": false,
    "selectors": [
      "ui-avatar"
    ],
    "symbols": [
      "UiAvatar"
    ],
    "props": [
      {
        "owner": "UiAvatar",
        "name": "src",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiAvatar",
        "name": "alt",
        "kind": "input",
        "type": "string",
        "default": "'Avatar'"
      },
      {
        "owner": "UiAvatar",
        "name": "fallback",
        "kind": "input",
        "type": "string",
        "default": "'?'"
      },
      {
        "owner": "UiAvatar",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-avatar src=\"\" alt=\"Ada Lovelace\" fallback=\"AL\" />"
  },
  {
    "slug": "badge",
    "title": "Badge",
    "category": "Data & Feedback",
    "description": "Displays a badge or a component that looks like a badge.",
    "isNew": false,
    "selectors": [
      "[uiBadge]"
    ],
    "symbols": [
      "UiBadge"
    ],
    "props": [
      {
        "owner": "UiBadge",
        "name": "variant",
        "kind": "input",
        "type": "BadgeVariants['variant']",
        "default": "'default'"
      },
      {
        "owner": "UiBadge",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<span uiBadge>Default</span>\n<span uiBadge variant=\"secondary\">Secondary</span>\n<span uiBadge variant=\"destructive\">Destructive</span>\n<span uiBadge variant=\"outline\">Outline</span>"
  },
  {
    "slug": "breadcrumb",
    "title": "Breadcrumb",
    "category": "Layout & Navigation",
    "description": "Displays the path to the current resource using a hierarchy of links.",
    "isNew": false,
    "selectors": [
      "nav[uiBreadcrumb]",
      "ol[uiBreadcrumbList]",
      "li[uiBreadcrumbItem]",
      "a[uiBreadcrumbLink]"
    ],
    "symbols": [
      "UiBreadcrumb",
      "UiBreadcrumbList",
      "UiBreadcrumbItem",
      "UiBreadcrumbLink"
    ],
    "props": [
      {
        "owner": "UiBreadcrumb",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiBreadcrumbList",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiBreadcrumbItem",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiBreadcrumbLink",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<nav uiBreadcrumb>\n  <ol uiBreadcrumbList>\n    <li uiBreadcrumbItem><a uiBreadcrumbLink href=\"#\">Home</a></li>\n    <li aria-hidden=\"true\">/</li>\n    <li uiBreadcrumbItem><a uiBreadcrumbLink href=\"#\">Components</a></li>\n    <li aria-hidden=\"true\">/</li>\n    <li uiBreadcrumbItem class=\"text-foreground font-medium\">Breadcrumb</li>\n  </ol>\n</nav>"
  },
  {
    "slug": "bubble",
    "title": "Bubble",
    "category": "Chat & Agentic AI",
    "description": "Compact chat speech bubble directive with default and muted variants.",
    "isNew": false,
    "selectors": [
      "[uiBubble]"
    ],
    "symbols": [
      "UiBubble"
    ],
    "props": [
      {
        "owner": "UiBubble",
        "name": "variant",
        "kind": "input",
        "type": "'default' | 'muted'",
        "default": "'default'"
      },
      {
        "owner": "UiBubble",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiBubble>Hello from shadcn-ng!</div>\n<div uiBubble variant=\"muted\">Signals + Tailwind CSS v4</div>"
  },
  {
    "slug": "button",
    "title": "Button",
    "category": "Forms & Inputs",
    "description": "Displays a button or a link styled with CVA variants and sizes.",
    "isNew": false,
    "selectors": [
      "button[uiButton], a[uiButton]"
    ],
    "symbols": [
      "UiButton"
    ],
    "props": [
      {
        "owner": "UiButton",
        "name": "variant",
        "kind": "input",
        "type": "ButtonVariants['variant']",
        "default": "'default'"
      },
      {
        "owner": "UiButton",
        "name": "size",
        "kind": "input",
        "type": "ButtonVariants['size']",
        "default": "'default'"
      },
      {
        "owner": "UiButton",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<button uiButton>Default</button>\n<button uiButton variant=\"secondary\">Secondary</button>\n<button uiButton variant=\"outline\">Outline</button>\n<button uiButton variant=\"destructive\">Destructive</button>\n<button uiButton variant=\"ghost\">Ghost</button>\n<button uiButton variant=\"link\">Link</button>"
  },
  {
    "slug": "button-group",
    "title": "Button Group",
    "category": "Forms & Inputs",
    "description": "A container that groups related buttons together with seamless borders.",
    "isNew": false,
    "selectors": [
      "[uiButtonGroup]"
    ],
    "symbols": [
      "UiButtonGroup"
    ],
    "props": [
      {
        "owner": "UiButtonGroup",
        "name": "orientation",
        "kind": "input",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'"
      },
      {
        "owner": "UiButtonGroup",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiButtonGroup>\n  <button uiButton variant=\"outline\">Day</button>\n  <button uiButton variant=\"outline\">Week</button>\n  <button uiButton variant=\"outline\">Month</button>\n</div>"
  },
  {
    "slug": "calendar",
    "title": "Calendar",
    "category": "Data & Feedback",
    "description": "A date calendar component with two-way Signal selection.",
    "isNew": false,
    "selectors": [
      "ui-calendar"
    ],
    "symbols": [
      "UiCalendar"
    ],
    "props": [
      {
        "owner": "UiCalendar",
        "name": "monthLabel",
        "kind": "input",
        "type": "string",
        "default": "'December 2026'"
      },
      {
        "owner": "UiCalendar",
        "name": "totalDays",
        "kind": "input",
        "type": "number",
        "default": "31"
      },
      {
        "owner": "UiCalendar",
        "name": "selectedDay",
        "kind": "model",
        "type": "number",
        "default": "17"
      },
      {
        "owner": "UiCalendar",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-calendar monthLabel=\"December 2026\" [totalDays]=\"31\" [(selectedDay)]=\"day\" />"
  },
  {
    "slug": "card",
    "title": "Card",
    "category": "Layout & Navigation",
    "description": "Displays a card with composable header, title, description, content, and footer directives.",
    "isNew": false,
    "selectors": [
      "[uiCard]",
      "[uiCardHeader]",
      "[uiCardTitle]",
      "[uiCardDescription]",
      "[uiCardContent]",
      "[uiCardFooter]"
    ],
    "symbols": [
      "UiCard",
      "UiCardHeader",
      "UiCardTitle",
      "UiCardDescription",
      "UiCardContent",
      "UiCardFooter"
    ],
    "props": [
      {
        "owner": "UiCard",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiCardHeader",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiCardTitle",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiCardDescription",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiCardContent",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiCardFooter",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiCard class=\"max-w-sm\">\n  <div uiCardHeader>\n    <h3 uiCardTitle>Create project</h3>\n    <p uiCardDescription>Deploy your new project in one-click.</p>\n  </div>\n  <div uiCardContent>\n    <p class=\"text-sm text-muted-foreground\">Card body content.</p>\n  </div>\n  <div uiCardFooter class=\"justify-end gap-2\">\n    <button uiButton variant=\"outline\">Cancel</button>\n    <button uiButton>Deploy</button>\n  </div>\n</div>"
  },
  {
    "slug": "carousel",
    "title": "Carousel",
    "category": "Data & Feedback",
    "description": "A carousel with previous and next slide controls powered by Signals.",
    "isNew": false,
    "selectors": [
      "ui-carousel"
    ],
    "symbols": [
      "UiCarousel"
    ],
    "props": [
      {
        "owner": "UiCarousel",
        "name": "total",
        "kind": "input",
        "type": "number",
        "default": "3"
      }
    ],
    "code": "<ui-carousel #c [total]=\"3\">\n  <div class=\"rounded-lg border bg-muted/40 p-8 text-center\">\n    Slide {{ c.currentIndex() + 1 }} of 3\n  </div>\n</ui-carousel>"
  },
  {
    "slug": "chart",
    "title": "Chart",
    "category": "Data & Feedback",
    "description": "Zero-dependency responsive SVG charts (bar, line, area, donut) bound to semantic CSS theme tokens.",
    "isNew": true,
    "selectors": [
      "ui-chart"
    ],
    "symbols": [
      "UiChart"
    ],
    "props": [
      {
        "owner": "UiChart",
        "name": "data",
        "kind": "input (required)",
        "type": "UiChartDatum[]",
        "default": "\u2014"
      },
      {
        "owner": "UiChart",
        "name": "type",
        "kind": "input",
        "type": "'bar' | 'line' | 'area' | 'donut'",
        "default": "'bar'"
      },
      {
        "owner": "UiChart",
        "name": "title",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiChart",
        "name": "showLegend",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiChart",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-chart\n  title=\"Monthly Revenue\"\n  type=\"bar\"\n  [data]=\"[\n    { label: 'Jan', value: 42 },\n    { label: 'Feb', value: 68 },\n    { label: 'Mar', value: 55 },\n    { label: 'Apr', value: 89 }\n  ]\"\n/>"
  },
  {
    "slug": "checkbox",
    "title": "Checkbox",
    "category": "Forms & Inputs",
    "description": "A control that allows the user to toggle between checked and unchecked states. Implements ControlValueAccessor.",
    "isNew": false,
    "selectors": [
      "ui-checkbox"
    ],
    "symbols": [
      "UiCheckbox"
    ],
    "props": [
      {
        "owner": "UiCheckbox",
        "name": "checked",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiCheckbox",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiCheckbox",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<label class=\"flex items-center gap-2 text-sm cursor-pointer\">\n  <ui-checkbox [(checked)]=\"accepted\" />\n  <span>Accept terms and conditions</span>\n</label>"
  },
  {
    "slug": "code-block",
    "title": "Code Block",
    "category": "Chat & Agentic AI",
    "description": "Displays formatted source code with an optional header title and one-click copy button.",
    "isNew": false,
    "selectors": [
      "ui-code-block"
    ],
    "symbols": [
      "UiCodeBlock"
    ],
    "props": [
      {
        "owner": "UiCodeBlock",
        "name": "code",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiCodeBlock",
        "name": "title",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiCodeBlock",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-code-block\n  title=\"app.config.ts\"\n  [code]=\"'export const appConfig = { providers: [provideZonelessChangeDetection()] };'\"\n/>"
  },
  {
    "slug": "collapsible",
    "title": "Collapsible",
    "category": "Layout & Navigation",
    "description": "An interactive component which expands and collapses a panel.",
    "isNew": false,
    "selectors": [
      "ui-collapsible"
    ],
    "symbols": [
      "UiCollapsible"
    ],
    "props": [
      {
        "owner": "UiCollapsible",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiCollapsible",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      }
    ],
    "code": "<ui-collapsible [(open)]=\"isOpen\">\n  <button collapsibleTrigger uiButton variant=\"outline\" size=\"sm\">\n    {{ isOpen() ? 'Hide' : 'Show' }} Details\n  </button>\n  <div class=\"rounded-md border p-3 text-sm mt-2\">Hidden collapsible details.</div>\n</ui-collapsible>"
  },
  {
    "slug": "combobox",
    "title": "Combobox",
    "category": "Forms & Inputs",
    "description": "Autocomplete input and filterable listbox with ControlValueAccessor, click-outside, and Escape support.",
    "isNew": false,
    "selectors": [
      "ui-combobox"
    ],
    "symbols": [
      "UiCombobox"
    ],
    "props": [
      {
        "owner": "UiCombobox",
        "name": "options",
        "kind": "input (required)",
        "type": "UiComboboxOption[]",
        "default": "\u2014"
      },
      {
        "owner": "UiCombobox",
        "name": "value",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiCombobox",
        "name": "placeholder",
        "kind": "input",
        "type": "string",
        "default": "'Search...'"
      },
      {
        "owner": "UiCombobox",
        "name": "emptyText",
        "kind": "input",
        "type": "string",
        "default": "'No results found.'"
      },
      {
        "owner": "UiCombobox",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiCombobox",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-combobox\n  [options]=\"[\n    { value: 'angular', label: 'Angular' },\n    { value: 'signals', label: 'Signals' },\n    { value: 'tailwind', label: 'Tailwind CSS' }\n  ]\"\n  [(value)]=\"selected\"\n  placeholder=\"Select framework...\"\n/>"
  },
  {
    "slug": "command",
    "title": "Command",
    "category": "Overlays & Menus",
    "description": "Fast, composable command menu container for Angular.",
    "isNew": false,
    "selectors": [
      "ui-command"
    ],
    "symbols": [
      "UiCommand"
    ],
    "props": [
      {
        "owner": "UiCommand",
        "name": "placeholder",
        "kind": "input",
        "type": "string",
        "default": "'Type a command or search...'"
      },
      {
        "owner": "UiCommand",
        "name": "search",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiCommand",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-command [(search)]=\"query\" placeholder=\"Type a command...\">\n  <div class=\"px-2 py-1.5 text-xs font-medium text-muted-foreground\">Suggestions</div>\n  <button class=\"w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Calendar</button>\n  <button class=\"w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Settings</button>\n</ui-command>"
  },
  {
    "slug": "context-menu",
    "title": "Context Menu",
    "category": "Overlays & Menus",
    "description": "Displays a menu at pointer coordinates on right-click with outside-click and Escape dismissal.",
    "isNew": false,
    "selectors": [
      "ui-context-menu"
    ],
    "symbols": [
      "UiContextMenu"
    ],
    "props": [],
    "code": "<ui-context-menu>\n  <div contextTrigger class=\"flex h-28 w-64 items-center justify-center rounded-md border border-dashed text-sm\">\n    Right click here\n  </div>\n  <button class=\"block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Back</button>\n  <button class=\"block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Reload</button>\n</ui-context-menu>"
  },
  {
    "slug": "data-table",
    "title": "Data Table",
    "category": "Data & Feedback",
    "description": "Generic Signal-powered data table with sorting, global filtering, pagination, and row selection.",
    "isNew": true,
    "selectors": [
      "ui-data-table"
    ],
    "symbols": [
      "UiDataTable"
    ],
    "props": [
      {
        "owner": "UiDataTable",
        "name": "data",
        "kind": "input (required)",
        "type": "T[]",
        "default": "\u2014"
      },
      {
        "owner": "UiDataTable",
        "name": "searchable",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiDataTable",
        "name": "searchPlaceholder",
        "kind": "input",
        "type": "string",
        "default": "'Filter rows...'"
      },
      {
        "owner": "UiDataTable",
        "name": "selectable",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiDataTable",
        "name": "pageSize",
        "kind": "input",
        "type": "number",
        "default": "10"
      },
      {
        "owner": "UiDataTable",
        "name": "emptyText",
        "kind": "input",
        "type": "string",
        "default": "'No results.'"
      },
      {
        "owner": "UiDataTable",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiDataTable",
        "name": "rowClick",
        "kind": "output",
        "type": "T",
        "default": "\u2014"
      },
      {
        "owner": "UiDataTable",
        "name": "selectionChange",
        "kind": "output",
        "type": "T[]",
        "default": "\u2014"
      }
    ],
    "code": "<ui-data-table\n  [data]=\"rows\"\n  [columns]=\"[\n    { key: 'name', header: 'Name', sortable: true },\n    { key: 'status', header: 'Status', sortable: true },\n    { key: 'amount', header: 'Amount', align: 'right', sortable: true }\n  ]\"\n  [selectable]=\"true\"\n  [pageSize]=\"5\"\n/>"
  },
  {
    "slug": "date-picker",
    "title": "Date Picker",
    "category": "Forms & Inputs",
    "description": "A clean styled native date input with two-way Signal binding.",
    "isNew": false,
    "selectors": [
      "ui-date-picker"
    ],
    "symbols": [
      "UiDatePicker"
    ],
    "props": [
      {
        "owner": "UiDatePicker",
        "name": "value",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiDatePicker",
        "name": "label",
        "kind": "input",
        "type": "string",
        "default": "'Pick a date'"
      }
    ],
    "code": "<ui-date-picker label=\"Schedule date\" [(value)]=\"date\" />"
  },
  {
    "slug": "dialog",
    "title": "Dialog",
    "category": "Overlays & Menus",
    "description": "A window overlaid on the primary window with backdrop click and Escape key handling.",
    "isNew": false,
    "selectors": [
      "ui-dialog"
    ],
    "symbols": [
      "UiDialog"
    ],
    "props": [
      {
        "owner": "UiDialog",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiDialog",
        "name": "closeOnBackdrop",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiDialog",
        "name": "closeOnEscape",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiDialog",
        "name": "showCloseButton",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiDialog",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<button uiButton (click)=\"open.set(true)\">Open Dialog</button>\n<ui-dialog [(open)]=\"open\">\n  <h3 class=\"text-lg font-semibold\">Edit profile</h3>\n  <p class=\"text-sm text-muted-foreground\">Make changes to your profile here.</p>\n  <div class=\"flex justify-end mt-4\">\n    <button uiButton (click)=\"open.set(false)\">Save changes</button>\n  </div>\n</ui-dialog>"
  },
  {
    "slug": "direction",
    "title": "Direction",
    "category": "Layout & Navigation",
    "description": "Signal-based LTR/RTL direction provider service and scoped [uiDir] directive.",
    "isNew": true,
    "selectors": [
      "[uiDir]"
    ],
    "symbols": [
      "UiDirectionService",
      "UiDirection"
    ],
    "props": [
      {
        "owner": "UiDirection",
        "name": "uiDir",
        "kind": "input",
        "type": "UiDir | ''",
        "default": "''"
      }
    ],
    "code": "<div [uiDir]=\"'rtl'\" class=\"rounded-md border p-4 text-sm\">\n  \u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0643\u0645 \u0641\u064a shadcn-ng \u2014 \u062f\u0639\u0645 \u0643\u0627\u0645\u0644 \u0644\u0644\u0627\u062a\u062c\u0627\u0647 \u0645\u0646 \u0627\u0644\u064a\u0645\u064a\u0646 \u0625\u0644\u0649 \u0627\u0644\u064a\u0633\u0627\u0631.\n</div>"
  },
  {
    "slug": "drawer",
    "title": "Drawer",
    "category": "Overlays & Menus",
    "description": "A bottom-sheet drawer panel with Escape key and backdrop dismissal.",
    "isNew": false,
    "selectors": [
      "ui-drawer"
    ],
    "symbols": [
      "UiDrawer"
    ],
    "props": [
      {
        "owner": "UiDrawer",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiDrawer",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<button uiButton variant=\"outline\" (click)=\"open.set(true)\">Open Drawer</button>\n<ui-drawer [(open)]=\"open\">\n  <h3 class=\"text-lg font-semibold\">Move Goal</h3>\n  <p class=\"text-sm text-muted-foreground\">Set your daily activity goal.</p>\n</ui-drawer>"
  },
  {
    "slug": "dropdown-menu",
    "title": "Dropdown Menu",
    "category": "Overlays & Menus",
    "description": "Displays a menu to the user triggered by a button, with outside-click and Escape handling.",
    "isNew": false,
    "selectors": [
      "ui-dropdown-menu"
    ],
    "symbols": [
      "UiDropdownMenu"
    ],
    "props": [
      {
        "owner": "UiDropdownMenu",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiDropdownMenu",
        "name": "align",
        "kind": "input",
        "type": "'start' | 'end'",
        "default": "'end'"
      },
      {
        "owner": "UiDropdownMenu",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-dropdown-menu align=\"start\">\n  <button dropdownTrigger uiButton variant=\"outline\">Open Menu</button>\n  <button class=\"block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Profile</button>\n  <button class=\"block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Billing</button>\n  <button class=\"block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent\">Log out</button>\n</ui-dropdown-menu>"
  },
  {
    "slug": "empty",
    "title": "Empty",
    "category": "Data & Feedback",
    "description": "Displays an empty state placeholder with title, description, and action slot.",
    "isNew": false,
    "selectors": [
      "ui-empty"
    ],
    "symbols": [
      "UiEmpty"
    ],
    "props": [
      {
        "owner": "UiEmpty",
        "name": "title",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiEmpty",
        "name": "description",
        "kind": "input",
        "type": "string",
        "default": "''"
      }
    ],
    "code": "<ui-empty title=\"No projects yet\" description=\"Create your first project to get started.\">\n  <button uiButton size=\"sm\">New Project</button>\n</ui-empty>"
  },
  {
    "slug": "field",
    "title": "Field",
    "category": "Forms & Inputs",
    "description": "Composable form field wrapper with description and accessible alert error directives.",
    "isNew": false,
    "selectors": [
      "[uiField]",
      "[uiFieldDescription]",
      "[uiFieldError]"
    ],
    "symbols": [
      "UiField",
      "UiFieldDescription",
      "UiFieldError"
    ],
    "props": [
      {
        "owner": "UiField",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiFieldDescription",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiFieldError",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiField class=\"max-w-sm\">\n  <label uiLabel for=\"email\">Email</label>\n  <input uiInput id=\"email\" type=\"email\" placeholder=\"you@example.com\" />\n  <span uiFieldDescription>We will never share your email.</span>\n</div>"
  },
  {
    "slug": "hover-card",
    "title": "Hover Card",
    "category": "Overlays & Menus",
    "description": "For sighted users to preview content available behind a link on hover.",
    "isNew": false,
    "selectors": [
      "ui-hover-card"
    ],
    "symbols": [
      "UiHoverCard"
    ],
    "props": [
      {
        "owner": "UiHoverCard",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-hover-card>\n  <a hoverTrigger class=\"text-sm font-medium underline underline-offset-4 cursor-pointer\">@shadcn-ng</a>\n  <div class=\"space-y-1\">\n    <h4 class=\"text-sm font-semibold\">shadcn-ng</h4>\n    <p class=\"text-xs text-muted-foreground\">Angular v21 Signal-based component library.</p>\n  </div>\n</ui-hover-card>"
  },
  {
    "slug": "input",
    "title": "Input",
    "category": "Forms & Inputs",
    "description": "Displays a form input field styled with Tailwind CSS v4 tokens and aria-invalid support.",
    "isNew": false,
    "selectors": [
      "input[uiInput]"
    ],
    "symbols": [
      "UiInput"
    ],
    "props": [
      {
        "owner": "UiInput",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<input uiInput type=\"email\" placeholder=\"Email address\" class=\"max-w-sm\" />"
  },
  {
    "slug": "input-group",
    "title": "Input Group",
    "category": "Forms & Inputs",
    "description": "Groups prefix/suffix addons seamlessly with an input control.",
    "isNew": false,
    "selectors": [
      "[uiInputGroup]"
    ],
    "symbols": [
      "UiInputGroup"
    ],
    "props": [
      {
        "owner": "UiInputGroup",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiInputGroup class=\"max-w-sm\">\n  <span class=\"px-3 text-xs text-muted-foreground border-r bg-muted/40 h-9 flex items-center\">https://</span>\n  <input class=\"h-9 flex-1 bg-transparent px-3 text-sm outline-none\" placeholder=\"shadcn-ng.dev\" />\n</div>"
  },
  {
    "slug": "input-otp",
    "title": "Input OTP",
    "category": "Forms & Inputs",
    "description": "Accessible one-time password input with auto-advance, backspace navigation, paste support, and ControlValueAccessor.",
    "isNew": false,
    "selectors": [
      "ui-input-otp"
    ],
    "symbols": [
      "UiInputOtp"
    ],
    "props": [
      {
        "owner": "UiInputOtp",
        "name": "length",
        "kind": "input",
        "type": "number",
        "default": "6"
      },
      {
        "owner": "UiInputOtp",
        "name": "value",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiInputOtp",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiInputOtp",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-input-otp [length]=\"6\" [(value)]=\"otp\" />"
  },
  {
    "slug": "item",
    "title": "Item",
    "category": "Data & Feedback",
    "description": "Composable list-item primitive with media, content, title, description, actions, header, footer, and separators.",
    "isNew": true,
    "selectors": [
      "[uiItemGroup]",
      "[uiItemSeparator]",
      "[uiItem]",
      "[uiItemMedia]",
      "[uiItemContent]",
      "[uiItemTitle]",
      "[uiItemDescription]",
      "[uiItemActions]",
      "[uiItemHeader]",
      "[uiItemFooter]"
    ],
    "symbols": [
      "UiItemGroup",
      "UiItemSeparator",
      "UiItem",
      "UiItemMedia",
      "UiItemContent",
      "UiItemTitle",
      "UiItemDescription",
      "UiItemActions",
      "UiItemHeader",
      "UiItemFooter"
    ],
    "props": [
      {
        "owner": "UiItemGroup",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemSeparator",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItem",
        "name": "variant",
        "kind": "input",
        "type": "ItemVariants['variant']",
        "default": "'default'"
      },
      {
        "owner": "UiItem",
        "name": "size",
        "kind": "input",
        "type": "ItemVariants['size']",
        "default": "'default'"
      },
      {
        "owner": "UiItem",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemMedia",
        "name": "variant",
        "kind": "input",
        "type": "'default' | 'icon' | 'image'",
        "default": "'default'"
      },
      {
        "owner": "UiItemMedia",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemContent",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemTitle",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemDescription",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemActions",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemHeader",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiItemFooter",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiItemGroup class=\"w-full max-w-md rounded-lg border\">\n  <div uiItem>\n    <div uiItemMedia variant=\"icon\">\u26a1</div>\n    <div uiItemContent>\n      <div uiItemTitle>Zoneless Signals</div>\n      <p uiItemDescription>Fine-grained reactivity without Zone.js overhead.</p>\n    </div>\n    <div uiItemActions><button uiButton size=\"sm\" variant=\"outline\">Configure</button></div>\n  </div>\n</div>"
  },
  {
    "slug": "kbd",
    "title": "Kbd",
    "category": "Typography & Utilities",
    "description": "Displays a keyboard shortcut keycap badge.",
    "isNew": false,
    "selectors": [
      "kbd[uiKbd]"
    ],
    "symbols": [
      "UiKbd"
    ],
    "props": [
      {
        "owner": "UiKbd",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<p class=\"text-sm text-muted-foreground\">Press <kbd uiKbd>\u2318</kbd> + <kbd uiKbd>K</kbd> to search.</p>"
  },
  {
    "slug": "label",
    "title": "Label",
    "category": "Forms & Inputs",
    "description": "Renders an accessible label associated with form controls.",
    "isNew": false,
    "selectors": [
      "label[uiLabel]"
    ],
    "symbols": [
      "UiLabel"
    ],
    "props": [
      {
        "owner": "UiLabel",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<label uiLabel for=\"username\">Username</label>"
  },
  {
    "slug": "marker",
    "title": "Marker",
    "category": "Chat & Agentic AI",
    "description": "Horizontal labeled divider for chat timelines, dates, or section markers.",
    "isNew": false,
    "selectors": [
      "ui-marker"
    ],
    "symbols": [
      "UiMarker"
    ],
    "props": [
      {
        "owner": "UiMarker",
        "name": "label",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiMarker",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-marker label=\"Today\" />"
  },
  {
    "slug": "menubar",
    "title": "Menubar",
    "category": "Layout & Navigation",
    "description": "A visually persistent menu common in desktop applications.",
    "isNew": false,
    "selectors": [
      "[uiMenubar]"
    ],
    "symbols": [
      "UiMenubar"
    ],
    "props": [
      {
        "owner": "UiMenubar",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiMenubar>\n  <button uiButton variant=\"ghost\" size=\"sm\">File</button>\n  <button uiButton variant=\"ghost\" size=\"sm\">Edit</button>\n  <button uiButton variant=\"ghost\" size=\"sm\">View</button>\n</div>"
  },
  {
    "slug": "message",
    "title": "Message",
    "category": "Chat & Agentic AI",
    "description": "Chat message container supporting user, assistant, and system roles.",
    "isNew": false,
    "selectors": [
      "ui-message"
    ],
    "symbols": [
      "UiMessage"
    ],
    "props": [
      {
        "owner": "UiMessage",
        "name": "role",
        "kind": "input",
        "type": "'user' | 'assistant' | 'system'",
        "default": "'assistant'"
      },
      {
        "owner": "UiMessage",
        "name": "author",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiMessage",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div class=\"space-y-3 w-full max-w-md\">\n  <ui-message role=\"user\" author=\"You\">How do I install shadcn-ng?</ui-message>\n  <ui-message role=\"assistant\" author=\"Assistant\">Run npm i @ngx-shadcn/ui to get started.</ui-message>\n</div>"
  },
  {
    "slug": "message-scroller",
    "title": "Message Scroller",
    "category": "Chat & Agentic AI",
    "description": "Auto-scrolling chat viewport with scroll-fade edges and a floating 'New messages' button.",
    "isNew": true,
    "selectors": [
      "ui-message-scroller"
    ],
    "symbols": [
      "UiMessageScroller"
    ],
    "props": [
      {
        "owner": "UiMessageScroller",
        "name": "autoScrollTrigger",
        "kind": "input",
        "type": "unknown",
        "default": "null"
      },
      {
        "owner": "UiMessageScroller",
        "name": "fadeEdges",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiMessageScroller",
        "name": "threshold",
        "kind": "input",
        "type": "number",
        "default": "48"
      },
      {
        "owner": "UiMessageScroller",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-message-scroller [autoScrollTrigger]=\"messages().length\" class=\"h-48 border rounded-lg\">\n  @for (m of messages(); track $index) {\n    <ui-message [role]=\"m.role\">{{ m.text }}</ui-message>\n  }\n</ui-message-scroller>"
  },
  {
    "slug": "native-select",
    "title": "Native Select",
    "category": "Forms & Inputs",
    "description": "Styled native HTML <select> wrapper with chevron icon, size variants, and ControlValueAccessor.",
    "isNew": true,
    "selectors": [
      "option[uiNativeSelectOption]",
      "optgroup[uiNativeSelectOptGroup]",
      "ui-native-select"
    ],
    "symbols": [
      "UiNativeSelectOption",
      "UiNativeSelectOptGroup",
      "UiNativeSelect"
    ],
    "props": [
      {
        "owner": "UiNativeSelect",
        "name": "value",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiNativeSelect",
        "name": "size",
        "kind": "input",
        "type": "'sm' | 'default'",
        "default": "'default'"
      },
      {
        "owner": "UiNativeSelect",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiNativeSelect",
        "name": "invalid",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiNativeSelect",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-native-select [(value)]=\"role\" class=\"max-w-xs\">\n  <option uiNativeSelectOption value=\"admin\">Admin</option>\n  <option uiNativeSelectOption value=\"editor\">Editor</option>\n  <option uiNativeSelectOption value=\"viewer\">Viewer</option>\n</ui-native-select>"
  },
  {
    "slug": "navigation-menu",
    "title": "Navigation Menu",
    "category": "Layout & Navigation",
    "description": "A collection of links for navigating websites.",
    "isNew": false,
    "selectors": [
      "nav[uiNavigationMenu]"
    ],
    "symbols": [
      "UiNavigationMenu"
    ],
    "props": [
      {
        "owner": "UiNavigationMenu",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<nav uiNavigationMenu>\n  <a uiButton variant=\"ghost\" size=\"sm\">Getting Started</a>\n  <a uiButton variant=\"ghost\" size=\"sm\">Components</a>\n  <a uiButton variant=\"ghost\" size=\"sm\">Examples</a>\n</nav>"
  },
  {
    "slug": "pagination",
    "title": "Pagination",
    "category": "Layout & Navigation",
    "description": "Pagination with previous, next, and current page indicator.",
    "isNew": false,
    "selectors": [
      "ui-pagination"
    ],
    "symbols": [
      "UiPagination"
    ],
    "props": [
      {
        "owner": "UiPagination",
        "name": "page",
        "kind": "model",
        "type": "number",
        "default": "1"
      },
      {
        "owner": "UiPagination",
        "name": "totalPages",
        "kind": "input",
        "type": "number",
        "default": "1"
      }
    ],
    "code": "<ui-pagination [(page)]=\"page\" [totalPages]=\"10\" />"
  },
  {
    "slug": "popover",
    "title": "Popover",
    "category": "Overlays & Menus",
    "description": "Displays rich content in a floating panel triggered by a button, with click-outside and Escape support.",
    "isNew": false,
    "selectors": [
      "ui-popover"
    ],
    "symbols": [
      "UiPopover"
    ],
    "props": [
      {
        "owner": "UiPopover",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiPopover",
        "name": "align",
        "kind": "input",
        "type": "'start' | 'center' | 'end'",
        "default": "'end'"
      },
      {
        "owner": "UiPopover",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-popover align=\"start\">\n  <button popoverTrigger uiButton variant=\"outline\">Open Popover</button>\n  <div class=\"space-y-2\">\n    <h4 class=\"font-medium leading-none\">Dimensions</h4>\n    <p class=\"text-xs text-muted-foreground\">Set the dimensions for the layer.</p>\n  </div>\n</ui-popover>"
  },
  {
    "slug": "progress",
    "title": "Progress",
    "category": "Data & Feedback",
    "description": "Displays an indicator showing the completion progress of a task.",
    "isNew": false,
    "selectors": [
      "ui-progress"
    ],
    "symbols": [
      "UiProgress"
    ],
    "props": [
      {
        "owner": "UiProgress",
        "name": "value",
        "kind": "input",
        "type": "number",
        "default": "0"
      },
      {
        "owner": "UiProgress",
        "name": "max",
        "kind": "input",
        "type": "number",
        "default": "100"
      },
      {
        "owner": "UiProgress",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-progress [value]=\"66\" class=\"max-w-sm\" />"
  },
  {
    "slug": "questionnaire",
    "title": "Questionnaire",
    "category": "Data & Feedback",
    "description": "Multi-step interactive questionnaire supporting single-choice, multiple-choice, text, and rating prompts.",
    "isNew": true,
    "selectors": [
      "ui-questionnaire"
    ],
    "symbols": [
      "UiQuestionnaire"
    ],
    "props": [
      {
        "owner": "UiQuestionnaire",
        "name": "questions",
        "kind": "input (required)",
        "type": "UiQuestion[]",
        "default": "\u2014"
      },
      {
        "owner": "UiQuestionnaire",
        "name": "submitLabel",
        "kind": "input",
        "type": "string",
        "default": "'Submit'"
      },
      {
        "owner": "UiQuestionnaire",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiQuestionnaire",
        "name": "submitted",
        "kind": "output",
        "type": "UiQuestionnaireAnswers",
        "default": "\u2014"
      }
    ],
    "code": "<ui-questionnaire\n  [questions]=\"[\n    { id: 'role', prompt: 'What is your role?', type: 'single', options: ['Developer', 'Designer', 'PM'], required: true },\n    { id: 'rating', prompt: 'Rate shadcn-ng', type: 'rating', maxRating: 5, required: true }\n  ]\"\n  (submitted)=\"onSubmit($event)\"\n/>"
  },
  {
    "slug": "radio-group",
    "title": "Radio Group",
    "category": "Forms & Inputs",
    "description": "A set of checkable radio options with ControlValueAccessor support.",
    "isNew": false,
    "selectors": [
      "ui-radio-group"
    ],
    "symbols": [
      "UiRadioGroup"
    ],
    "props": [
      {
        "owner": "UiRadioGroup",
        "name": "options",
        "kind": "input (required)",
        "type": "UiRadioOption[]",
        "default": "\u2014"
      },
      {
        "owner": "UiRadioGroup",
        "name": "name",
        "kind": "input",
        "type": "string",
        "default": "'ui-radio'"
      },
      {
        "owner": "UiRadioGroup",
        "name": "value",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiRadioGroup",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiRadioGroup",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-radio-group\n  name=\"plan\"\n  [options]=\"[\n    { value: 'free', label: 'Free' },\n    { value: 'pro', label: 'Pro' },\n    { value: 'enterprise', label: 'Enterprise' }\n  ]\"\n  [(value)]=\"plan\"\n/>"
  },
  {
    "slug": "resizable",
    "title": "Resizable",
    "category": "Layout & Navigation",
    "description": "Resizable panel directive for flexible layouts.",
    "isNew": false,
    "selectors": [
      "[uiResizablePanel]"
    ],
    "symbols": [
      "UiResizablePanel"
    ],
    "props": [
      {
        "owner": "UiResizablePanel",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiResizablePanel class=\"h-32 w-64\">Drag the bottom-right corner to resize me.</div>"
  },
  {
    "slug": "scroll-area",
    "title": "Scroll Area",
    "category": "Layout & Navigation",
    "description": "Augments native scroll functionality with optional .scroll-fade edge masking.",
    "isNew": false,
    "selectors": [
      "[uiScrollArea]"
    ],
    "symbols": [
      "UiScrollArea"
    ],
    "props": [
      {
        "owner": "UiScrollArea",
        "name": "fade",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiScrollArea",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiScrollArea [fade]=\"true\" class=\"h-36 w-64 rounded-md border p-3 text-sm space-y-2\">\n  @for (n of [1,2,3,4,5,6,7,8]; track n) {\n    <div class=\"border-b pb-1\">Scrollable item #{{ n }}</div>\n  }\n</div>"
  },
  {
    "slug": "select",
    "title": "Select",
    "category": "Forms & Inputs",
    "description": "Displays a list of options for the user to pick from. Implements ControlValueAccessor.",
    "isNew": false,
    "selectors": [
      "ui-select"
    ],
    "symbols": [
      "UiSelect"
    ],
    "props": [
      {
        "owner": "UiSelect",
        "name": "options",
        "kind": "input (required)",
        "type": "UiSelectOption[]",
        "default": "\u2014"
      },
      {
        "owner": "UiSelect",
        "name": "value",
        "kind": "model",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiSelect",
        "name": "placeholder",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiSelect",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiSelect",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-select\n  placeholder=\"Select a fruit\"\n  [options]=\"[\n    { value: 'apple', label: 'Apple' },\n    { value: 'banana', label: 'Banana' },\n    { value: 'orange', label: 'Orange' }\n  ]\"\n  [(value)]=\"fruit\"\n  class=\"max-w-xs\"\n/>"
  },
  {
    "slug": "separator",
    "title": "Separator",
    "category": "Layout & Navigation",
    "description": "Visually or semantically separates content horizontally or vertically.",
    "isNew": false,
    "selectors": [
      "ui-separator"
    ],
    "symbols": [
      "UiSeparator"
    ],
    "props": [
      {
        "owner": "UiSeparator",
        "name": "orientation",
        "kind": "input",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'"
      },
      {
        "owner": "UiSeparator",
        "name": "decorative",
        "kind": "input",
        "type": "boolean",
        "default": "true"
      },
      {
        "owner": "UiSeparator",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div class=\"space-y-2 w-full max-w-sm\">\n  <div class=\"text-sm font-medium\">shadcn-ng</div>\n  <ui-separator />\n  <div class=\"text-xs text-muted-foreground\">Angular v21 + Tailwind CSS v4</div>\n</div>"
  },
  {
    "slug": "sheet",
    "title": "Sheet",
    "category": "Overlays & Menus",
    "description": "Extends Dialog to display slide-over content from left, right, top, or bottom.",
    "isNew": false,
    "selectors": [
      "ui-sheet"
    ],
    "symbols": [
      "UiSheet"
    ],
    "props": [
      {
        "owner": "UiSheet",
        "name": "open",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiSheet",
        "name": "side",
        "kind": "input",
        "type": "'left' | 'right' | 'top' | 'bottom'",
        "default": "'right'"
      },
      {
        "owner": "UiSheet",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<button uiButton variant=\"outline\" (click)=\"open.set(true)\">Open Sheet</button>\n<ui-sheet [(open)]=\"open\" side=\"right\">\n  <h3 class=\"text-lg font-semibold\">Edit Settings</h3>\n  <p class=\"text-sm text-muted-foreground mt-1\">Changes apply immediately.</p>\n</ui-sheet>"
  },
  {
    "slug": "sidebar",
    "title": "Sidebar",
    "category": "Layout & Navigation",
    "description": "A collapsible application sidebar container with smooth width transitions.",
    "isNew": false,
    "selectors": [
      "ui-sidebar"
    ],
    "symbols": [
      "UiSidebar"
    ],
    "props": [
      {
        "owner": "UiSidebar",
        "name": "collapsed",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiSidebar",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-sidebar [(collapsed)]=\"collapsed\" class=\"h-44 rounded-lg border\">\n  <button uiButton size=\"sm\" variant=\"ghost\" (click)=\"collapsed.set(!collapsed())\">\n    {{ collapsed() ? '\u2192' : '\u2190 Collapse' }}\n  </button>\n</ui-sidebar>"
  },
  {
    "slug": "skeleton",
    "title": "Skeleton",
    "category": "Data & Feedback",
    "description": "Use to show a placeholder while content is loading.",
    "isNew": false,
    "selectors": [
      "ui-skeleton"
    ],
    "symbols": [
      "UiSkeleton"
    ],
    "props": [
      {
        "owner": "UiSkeleton",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div class=\"flex items-center space-x-4\">\n  <ui-skeleton class=\"h-12 w-12 rounded-full\" />\n  <div class=\"space-y-2\">\n    <ui-skeleton class=\"h-4 w-[200px]\" />\n    <ui-skeleton class=\"h-4 w-[160px]\" />\n  </div>\n</div>"
  },
  {
    "slug": "slider",
    "title": "Slider",
    "category": "Forms & Inputs",
    "description": "An input where the user selects a numeric value from within a given range. Implements ControlValueAccessor.",
    "isNew": false,
    "selectors": [
      "ui-slider"
    ],
    "symbols": [
      "UiSlider"
    ],
    "props": [
      {
        "owner": "UiSlider",
        "name": "value",
        "kind": "model",
        "type": "number",
        "default": "50"
      },
      {
        "owner": "UiSlider",
        "name": "min",
        "kind": "input",
        "type": "number",
        "default": "0"
      },
      {
        "owner": "UiSlider",
        "name": "max",
        "kind": "input",
        "type": "number",
        "default": "100"
      },
      {
        "owner": "UiSlider",
        "name": "step",
        "kind": "input",
        "type": "number",
        "default": "1"
      },
      {
        "owner": "UiSlider",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiSlider",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-slider [(value)]=\"volume\" [min]=\"0\" [max]=\"100\" class=\"max-w-sm\" />"
  },
  {
    "slug": "spinner",
    "title": "Spinner",
    "category": "Data & Feedback",
    "description": "An accessible loading indicator spinner.",
    "isNew": false,
    "selectors": [
      "ui-spinner"
    ],
    "symbols": [
      "UiSpinner"
    ],
    "props": [
      {
        "owner": "UiSpinner",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div class=\"flex items-center gap-3\">\n  <ui-spinner />\n  <span class=\"text-sm text-muted-foreground\">Loading...</span>\n</div>"
  },
  {
    "slug": "switch",
    "title": "Switch",
    "category": "Forms & Inputs",
    "description": "A control that allows the user to toggle between checked and not checked. Implements ControlValueAccessor.",
    "isNew": false,
    "selectors": [
      "ui-switch"
    ],
    "symbols": [
      "UiSwitch"
    ],
    "props": [
      {
        "owner": "UiSwitch",
        "name": "checked",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiSwitch",
        "name": "disabled",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiSwitch",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<label class=\"flex items-center gap-2 text-sm cursor-pointer\">\n  <ui-switch [(checked)]=\"airplaneMode\" />\n  <span>Airplane Mode</span>\n</label>"
  },
  {
    "slug": "table",
    "title": "Table",
    "category": "Data & Feedback",
    "description": "A responsive composable HTML table built with Angular attribute directives.",
    "isNew": false,
    "selectors": [
      "table[uiTable]",
      "thead[uiTableHeader]",
      "tbody[uiTableBody]",
      "tr[uiTableRow]",
      "th[uiTableHead]",
      "td[uiTableCell]"
    ],
    "symbols": [
      "UiTable",
      "UiTableHeader",
      "UiTableBody",
      "UiTableRow",
      "UiTableHead",
      "UiTableCell"
    ],
    "props": [
      {
        "owner": "UiTable",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiTableHeader",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiTableBody",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiTableRow",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiTableHead",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiTableCell",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<table uiTable>\n  <thead uiTableHeader>\n    <tr uiTableRow><th uiTableHead>Invoice</th><th uiTableHead>Status</th><th uiTableHead class=\"text-right\">Amount</th></tr>\n  </thead>\n  <tbody uiTableBody>\n    <tr uiTableRow><td uiTableCell>INV-001</td><td uiTableCell>Paid</td><td uiTableCell class=\"text-right\">$250.00</td></tr>\n  </tbody>\n</table>"
  },
  {
    "slug": "tabs",
    "title": "Tabs",
    "category": "Layout & Navigation",
    "description": "A set of layered sections of content displayed one at a time.",
    "isNew": false,
    "selectors": [
      "ui-tabs"
    ],
    "symbols": [
      "UiTabs"
    ],
    "props": [
      {
        "owner": "UiTabs",
        "name": "tabs",
        "kind": "input (required)",
        "type": "UiTabItem[]",
        "default": "\u2014"
      },
      {
        "owner": "UiTabs",
        "name": "activeTab",
        "kind": "model (required)",
        "type": "string",
        "default": "\u2014"
      }
    ],
    "code": "<ui-tabs\n  [tabs]=\"[{ id: 'account', label: 'Account' }, { id: 'password', label: 'Password' }]\"\n  [(activeTab)]=\"tab\"\n>\n  <div class=\"rounded-md border p-4 text-sm\">Active tab: {{ tab() }}</div>\n</ui-tabs>"
  },
  {
    "slug": "textarea",
    "title": "Textarea",
    "category": "Forms & Inputs",
    "description": "Displays a styled form textarea with optional autosize and resize control.",
    "isNew": true,
    "selectors": [
      "textarea[uiTextarea]"
    ],
    "symbols": [
      "UiTextarea"
    ],
    "props": [
      {
        "owner": "UiTextarea",
        "name": "autosize",
        "kind": "input",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiTextarea",
        "name": "resize",
        "kind": "input",
        "type": "'none' | 'vertical' | 'horizontal' | 'both'",
        "default": "'vertical'"
      },
      {
        "owner": "UiTextarea",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<textarea uiTextarea [autosize]=\"true\" placeholder=\"Type your message here...\" class=\"max-w-sm\"></textarea>"
  },
  {
    "slug": "toast",
    "title": "Toast",
    "category": "Data & Feedback",
    "description": "A succinct message that is displayed temporarily via UiToastService and UiToaster.",
    "isNew": false,
    "selectors": [
      "ui-toaster"
    ],
    "symbols": [
      "UiToastService",
      "UiToaster"
    ],
    "props": [],
    "code": "// In your component:\nprivate toast = inject(UiToastService);\nnotify() {\n  this.toast.show({ title: 'Scheduled', description: 'Friday, Dec 18 at 10:00 AM' });\n}"
  },
  {
    "slug": "toggle",
    "title": "Toggle",
    "category": "Forms & Inputs",
    "description": "A two-state button that can be either on or off.",
    "isNew": false,
    "selectors": [
      "ui-toggle"
    ],
    "symbols": [
      "UiToggle"
    ],
    "props": [
      {
        "owner": "UiToggle",
        "name": "pressed",
        "kind": "model",
        "type": "boolean",
        "default": "false"
      },
      {
        "owner": "UiToggle",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-toggle [(pressed)]=\"bold\"><strong>B</strong></ui-toggle>"
  },
  {
    "slug": "toggle-group",
    "title": "Toggle Group",
    "category": "Forms & Inputs",
    "description": "A set of two-state toggle buttons grouped together.",
    "isNew": false,
    "selectors": [
      "[uiToggleGroup]"
    ],
    "symbols": [
      "UiToggleGroup"
    ],
    "props": [
      {
        "owner": "UiToggleGroup",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<div uiToggleGroup>\n  <ui-toggle>B</ui-toggle>\n  <ui-toggle>I</ui-toggle>\n  <ui-toggle>U</ui-toggle>\n</div>"
  },
  {
    "slug": "tooltip",
    "title": "Tooltip",
    "category": "Overlays & Menus",
    "description": "A popup that displays information related to an element when hovered or focused.",
    "isNew": false,
    "selectors": [
      "ui-tooltip"
    ],
    "symbols": [
      "UiTooltip"
    ],
    "props": [
      {
        "owner": "UiTooltip",
        "name": "content",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiTooltip",
        "name": "side",
        "kind": "input",
        "type": "'top' | 'bottom'",
        "default": "'top'"
      },
      {
        "owner": "UiTooltip",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<ui-tooltip content=\"Add to library\">\n  <button uiButton variant=\"outline\">Hover me</button>\n</ui-tooltip>"
  },
  {
    "slug": "trace",
    "title": "Trace",
    "category": "Chat & Agentic AI",
    "description": "Agentic step trace item with pending, running (shimmer), done, and error statuses.",
    "isNew": false,
    "selectors": [
      "ui-trace-item"
    ],
    "symbols": [
      "UiTraceItem"
    ],
    "props": [
      {
        "owner": "UiTraceItem",
        "name": "title",
        "kind": "input (required)",
        "type": "string",
        "default": "\u2014"
      },
      {
        "owner": "UiTraceItem",
        "name": "description",
        "kind": "input",
        "type": "string",
        "default": "''"
      },
      {
        "owner": "UiTraceItem",
        "name": "status",
        "kind": "input",
        "type": "UiTraceStatus",
        "default": "'done'"
      }
    ],
    "code": "<ui-trace-item title=\"Analyzing repository\" status=\"done\" description=\"Scanned 66 components\" />\n<ui-trace-item title=\"Generating docs\" status=\"running\" description=\"Building live previews...\" />"
  },
  {
    "slug": "typography",
    "title": "Typography",
    "category": "Typography & Utilities",
    "description": "Semantic heading, paragraph, and blockquote typography directives.",
    "isNew": false,
    "selectors": [
      "h1[uiH1]",
      "h2[uiH2]",
      "p[uiP]",
      "blockquote[uiBlockquote]"
    ],
    "symbols": [
      "UiH1",
      "UiH2",
      "UiP",
      "UiBlockquote"
    ],
    "props": [
      {
        "owner": "UiH1",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiH2",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiP",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      },
      {
        "owner": "UiBlockquote",
        "name": "class",
        "kind": "input",
        "type": "string",
        "default": "'', { alias: 'class' }"
      }
    ],
    "code": "<h1 uiH1>Heading 1</h1>\n<h2 uiH2>Heading 2</h2>\n<p uiP>Clean, readable prose powered by Tailwind CSS v4.</p>\n<blockquote uiBlockquote>\"Open Source. Open Code.\"</blockquote>"
  }
];
