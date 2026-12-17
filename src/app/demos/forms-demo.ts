import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  UiButton,
  UiCard,
  UiCardContent,
  UiCardDescription,
  UiCardFooter,
  UiCardHeader,
  UiCardTitle,
  UiCheckbox,
  UiCombobox,
  UiField,
  UiFieldDescription,
  UiFieldError,
  UiInput,
  UiInputOtp,
  UiLabel,
  UiNativeSelect,
  UiNativeSelectOption,
  UiRadioGroup,
  UiSeparator,
  UiSlider,
  UiSwitch,
  UiTextarea,
  UiToastService,
} from '@ngx-shadcn/ui';

@Component({
  selector: 'docs-forms-demo',
  imports: [
    JsonPipe, ReactiveFormsModule,
    UiButton, UiCard, UiCardContent, UiCardDescription, UiCardFooter, UiCardHeader, UiCardTitle,
    UiCheckbox, UiCombobox, UiField, UiFieldDescription, UiFieldError,
    UiInput, UiInputOtp, UiLabel, UiNativeSelect, UiNativeSelectOption,
    UiRadioGroup, UiSeparator, UiSlider, UiSwitch, UiTextarea,
  ],
  template: `
    <div class="grid gap-6 lg:grid-cols-3">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" uiCard class="lg:col-span-2">
        <div uiCardHeader>
          <h3 uiCardTitle>Account &amp; Security Settings</h3>
          <p uiCardDescription>Powered by Angular Reactive Forms + ControlValueAccessor across every shadcn-ng control.</p>
        </div>

        <div uiCardContent class="space-y-5">
          <div class="grid gap-4 sm:grid-cols-2">
            <div uiField>
              <label uiLabel for="fullName">Full Name</label>
              <input uiInput id="fullName" formControlName="fullName" placeholder="Ada Lovelace" />
              @if (form.controls.fullName.invalid && form.controls.fullName.touched) {
                <span uiFieldError>Full name is required.</span>
              }
            </div>

            <div uiField>
              <label uiLabel for="role">Role (Native Select)</label>
              <ui-native-select formControlName="role">
                <option uiNativeSelectOption value="admin">Administrator</option>
                <option uiNativeSelectOption value="maintainer">Maintainer</option>
                <option uiNativeSelectOption value="viewer">Viewer</option>
              </ui-native-select>
            </div>
          </div>

          <div uiField>
            <label uiLabel for="bio">Bio (Autosize Textarea)</label>
            <textarea uiTextarea id="bio" formControlName="bio" [autosize]="true" placeholder="Tell us about your team..."></textarea>
            <span uiFieldDescription>Markdown and plain text are supported.</span>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <div uiField>
              <label uiLabel>Primary Framework (Combobox)</label>
              <ui-combobox formControlName="framework" [options]="frameworks" placeholder="Search framework..." />
            </div>

            <div uiField>
              <label uiLabel>Billing Plan (Radio Group)</label>
              <ui-radio-group formControlName="plan" name="settings-plan" [options]="plans" />
            </div>
          </div>

          <ui-separator />

          <div uiField>
            <label uiLabel>API Rate Limit ({{ form.controls.rateLimit.value }} req/min)</label>
            <ui-slider formControlName="rateLimit" [min]="10" [max]="500" [step]="10" />
          </div>

          <div uiField>
            <label uiLabel>2FA Verification Code (Input OTP)</label>
            <ui-input-otp formControlName="otp" [length]="6" />
            <span uiFieldDescription>Supports auto-advance, Backspace, and clipboard paste.</span>
          </div>

          <div class="flex flex-col gap-3 pt-1">
            <label class="flex items-center justify-between rounded-lg border p-3 text-sm cursor-pointer">
              <div>
                <div class="font-medium">Security Alerts</div>
                <div class="text-xs text-muted-foreground">Receive emails about new logins and API keys.</div>
              </div>
              <ui-switch formControlName="securityAlerts" />
            </label>

            <label class="flex items-center gap-2.5 text-sm cursor-pointer">
              <ui-checkbox formControlName="acceptTerms" />
              <span>I agree to the workspace security policy</span>
            </label>
          </div>
        </div>

        <div uiCardFooter class="justify-end gap-2">
          <button uiButton type="button" variant="outline" (click)="reset()">Reset</button>
          <button uiButton type="submit" [disabled]="form.invalid">Save Settings</button>
        </div>
      </form>

      <div uiCard class="h-fit">
        <div uiCardHeader>
          <h3 uiCardTitle>Live Form State</h3>
          <p uiCardDescription>Reactive FormGroup value synced via ControlValueAccessor.</p>
        </div>
        <div uiCardContent>
          <pre class="overflow-x-auto rounded-md border bg-muted/50 p-3 text-xs leading-relaxed">{{ form.value | json }}</pre>
        </div>
      </div>
    </div>
  `,
})
export class FormsDemo {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(UiToastService);

  protected readonly frameworks = [
    { value: 'angular', label: 'Angular 21' },
    { value: 'analog', label: 'AnalogJS' },
    { value: 'nx', label: 'Nx Monorepo' },
  ];

  protected readonly plans = [
    { value: 'starter', label: 'Starter (Free)' },
    { value: 'pro', label: 'Pro ($19/mo)' },
    { value: 'enterprise', label: 'Enterprise' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['Ada Lovelace', Validators.required],
    role: ['admin'],
    bio: ['Building zoneless Angular apps with shadcn-ng and Tailwind CSS v4.'],
    framework: ['angular'],
    plan: ['pro'],
    rateLimit: [120],
    otp: ['202621'],
    securityAlerts: [true],
    acceptTerms: [true, Validators.requiredTrue],
  });

  protected onSubmit(): void {
    if (this.form.invalid) return;
    this.toast.show({
      title: 'Settings saved',
      description: `Updated profile for ${this.form.controls.fullName.value}.`,
    });
  }

  protected reset(): void {
    this.form.reset();
    this.toast.show({ title: 'Form reset to defaults' });
  }
}
