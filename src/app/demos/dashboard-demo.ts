import { Component, inject, signal } from '@angular/core';
import {
  UiAvatar,
  UiBadge,
  UiButton,
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardHeader,
  UiCardTitle,
  UiChart,
  UiDataTable,
  UiProgress,
  UiTabs,
  UiToastService,
  type UiChartDatum,
  type UiDataTableColumn,
} from '@ngx-shadcn/ui';

interface Transaction extends Record<string, unknown> {
  id: string;
  customer: string;
  email: string;
  plan: string;
  status: string;
  amount: string;
}

@Component({
  selector: 'docs-dashboard-demo',
  imports: [
    UiAvatar, UiBadge, UiButton,
    UiCard, UiCardContent, UiCardDescription, UiCardHeader, UiCardTitle,
    UiChart, UiDataTable, UiProgress, UiTabs,
  ],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-2xl font-bold tracking-tight">Dashboard</h2>
          <p class="text-sm text-muted-foreground">Real-time revenue, traffic, and customer activity powered by shadcn-ng.</p>
        </div>
        <div class="flex items-center gap-2">
          <button uiButton variant="outline" size="sm" (click)="toast.show({ title: 'Report exported', description: 'revenue-2026.csv downloaded.' })">
            Download CSV
          </button>
          <button uiButton size="sm" (click)="toast.show({ title: 'Synced', description: 'Metrics updated just now.' })">
            Refresh
          </button>
        </div>
      </div>

      <ui-tabs [tabs]="viewTabs" [(activeTab)]="activeView">
        @if (activeView() === 'overview') {
          <div class="mt-4 space-y-6">
            <!-- KPI Row -->
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              @for (kpi of kpis; track kpi.label) {
                <div uiCard>
                  <div uiCardHeader class="pb-2">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-medium text-muted-foreground">{{ kpi.label }}</span>
                      <span uiBadge variant="secondary">{{ kpi.delta }}</span>
                    </div>
                    <div class="text-2xl font-bold">{{ kpi.value }}</div>
                  </div>
                  <div uiCardContent>
                    <ui-progress [value]="kpi.progress" />
                  </div>
                </div>
              }
            </div>

            <!-- Charts Row -->
            <div class="grid gap-4 lg:grid-cols-7">
              <div class="lg:col-span-4">
                <ui-chart title="Monthly Revenue ($k)" type="bar" [data]="revenueData" />
              </div>
              <div class="lg:col-span-3">
                <ui-chart title="Traffic by Channel" type="donut" [data]="channelData" />
              </div>
            </div>

            <!-- Bottom Row -->
            <div class="grid gap-4 lg:grid-cols-7">
              <div uiCard class="lg:col-span-4">
                <div uiCardHeader>
                  <h3 uiCardTitle>Recent Transactions</h3>
                  <p uiCardDescription>Sortable, searchable, and paginated table.</p>
                </div>
                <div uiCardContent>
                  <ui-data-table
                    [data]="transactions"
                    [columns]="txColumns"
                    [pageSize]="4"
                    (rowClick)="toast.show({ title: $event.customer, description: $event.id + ' · ' + $event.amount })"
                  />
                </div>
              </div>

              <div uiCard class="lg:col-span-3">
                <div uiCardHeader>
                  <h3 uiCardTitle>Top Customers</h3>
                  <p uiCardDescription>You made 265 sales this month.</p>
                </div>
                <div uiCardContent class="space-y-4">
                  @for (sale of recentSales; track sale.email) {
                    <div class="flex items-center gap-3">
                      <ui-avatar [fallback]="sale.initials" class="h-9 w-9" />
                      <div class="min-w-0 flex-1">
                        <p class="truncate text-sm font-medium leading-none">{{ sale.name }}</p>
                        <p class="truncate text-xs text-muted-foreground">{{ sale.email }}</p>
                      </div>
                      <div class="text-sm font-semibold">{{ sale.amount }}</div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        } @else {
          <div class="mt-4 grid gap-4 md:grid-cols-2">
            <ui-chart title="Weekly Active Users (Area)" type="area" [data]="trafficData" />
            <ui-chart title="Conversion Trend (Line)" type="line" [data]="conversionData" />
          </div>
        }
      </ui-tabs>
    </div>
  `,
})
export class DashboardDemo {
  protected readonly toast = inject(UiToastService);
  protected readonly activeView = signal('overview');

  protected readonly viewTabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'analytics', label: 'Analytics' },
  ];

  protected readonly kpis = [
    { label: 'Total Revenue', value: '$45,231.89', delta: '+20.1%', progress: 82 },
    { label: 'Subscriptions', value: '+2,350', delta: '+18.4%', progress: 74 },
    { label: 'Active Users', value: '12,234', delta: '+12.0%', progress: 68 },
    { label: 'Conversion Rate', value: '4.38%', delta: '+2.4%', progress: 56 },
  ];

  protected readonly revenueData: UiChartDatum[] = [
    { label: 'Jul', value: 38 },
    { label: 'Aug', value: 52 },
    { label: 'Sep', value: 47 },
    { label: 'Oct', value: 64 },
    { label: 'Nov', value: 78 },
    { label: 'Dec', value: 94 },
  ];

  protected readonly channelData: UiChartDatum[] = [
    { label: 'Organic', value: 48 },
    { label: 'Direct', value: 26 },
    { label: 'GitHub', value: 18 },
    { label: 'Referral', value: 8 },
  ];

  protected readonly trafficData: UiChartDatum[] = [
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 185 },
    { label: 'Wed', value: 162 },
    { label: 'Thu', value: 240 },
    { label: 'Fri', value: 290 },
    { label: 'Sat', value: 210 },
    { label: 'Sun', value: 265 },
  ];

  protected readonly conversionData: UiChartDatum[] = [
    { label: 'W1', value: 31 },
    { label: 'W2', value: 38 },
    { label: 'W3', value: 36 },
    { label: 'W4', value: 44 },
    { label: 'W5', value: 52 },
  ];

  protected readonly txColumns: UiDataTableColumn<Transaction>[] = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'customer', header: 'Customer', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
    { key: 'amount', header: 'Amount', align: 'right', sortable: true },
  ];

  protected readonly transactions: Transaction[] = [
    { id: 'TX-1041', customer: 'Olivia Martin', email: 'olivia@acme.io', plan: 'Pro', status: 'Paid', amount: '$1,999.00' },
    { id: 'TX-1042', customer: 'Jackson Lee', email: 'jackson@dev.co', plan: 'Team', status: 'Paid', amount: '$390.00' },
    { id: 'TX-1043', customer: 'Isabella Nguyen', email: 'bella@studio.ai', plan: 'Enterprise', status: 'Pending', amount: '$2,499.00' },
    { id: 'TX-1044', customer: 'William Kim', email: 'will@cloud.dev', plan: 'Pro', status: 'Paid', amount: '$99.00' },
    { id: 'TX-1045', customer: 'Sofia Davis', email: 'sofia@labs.io', plan: 'Team', status: 'Refunded', amount: '$390.00' },
  ];

  protected readonly recentSales = [
    { name: 'Olivia Martin', email: 'olivia.martin@email.com', initials: 'OM', amount: '+$1,999.00' },
    { name: 'Jackson Lee', email: 'jackson.lee@email.com', initials: 'JL', amount: '+$390.00' },
    { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', initials: 'IN', amount: '+$2,499.00' },
    { name: 'William Kim', email: 'will@email.com', initials: 'WK', amount: '+$99.00' },
  ];
}
