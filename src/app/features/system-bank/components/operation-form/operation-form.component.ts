import { Component, computed, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowLeftRight, lucideCreditCard } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSelectImports } from '@spartan-ng/helm/select';
import { HlmTextareaImports } from '@spartan-ng/helm/textarea';

import { Conta } from '../../../../core/models/account.model';

export type OperationType = 'deposito' | 'saque' | 'transferencia' | 'pagamento';

export interface OperationFormValues {
  operationType: OperationType;
  amount: number;
  description: string;
  destination?: string;
}

@Component({
  selector: 'app-operation-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIcon,
    HlmCardImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
    HlmSelectImports,
    HlmTextareaImports,
    HlmEmptyImports,
  ],
  providers: [provideIcons({ lucideArrowLeftRight, lucideCreditCard })],
  templateUrl: './operation-form.component.html',
})
export class OperationFormComponent {
  readonly account = input<Conta | null>(null);
  readonly operationType = input<OperationType>('deposito');
  readonly isSubmitting = input(false);

  readonly submitOperation = output<OperationFormValues>();
  readonly cancelOperation = output<void>();

  private readonly formBuilder = inject(FormBuilder);

  readonly form = this.formBuilder.nonNullable.group({
    operationType: [this.operationType(), Validators.required],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    description: ['', [Validators.required, Validators.minLength(3)]],
    destination: [''],
  });

  readonly destinationVisible = computed(
    () => this.form.controls.operationType.value === 'transferencia',
  );

  readonly title = computed(() => {
    const currentOperation = this.form.controls.operationType.value ?? 'deposito';

    const labels: Record<OperationType, string> = {
      deposito: 'Depósito',
      saque: 'Saque',
      transferencia: 'Transferência',
      pagamento: 'Pagamento',
    };

    return labels[currentOperation];
  });

  readonly buttonLabel = computed(() => {
    if (this.isSubmitting()) {
      return 'Processando...';
    }

    return `Confirmar ${this.title().toLowerCase()}`;
  });

  constructor() {
    effect(() => {
      const nextType = this.operationType();

      if (nextType !== this.form.controls.operationType.value) {
        this.form.controls.operationType.setValue(nextType, { emitEvent: false });
      }
    });
  }

  onOperationTypeChange(value: OperationType | null | undefined): void {
    if (!value) {
      return;
    }

    this.form.controls.operationType.setValue(value);
    this.form.controls.operationType.markAsTouched();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { operationType, amount, description, destination } = this.form.getRawValue();
    const payload: OperationFormValues = {
      operationType,
      amount: Number(amount),
      description: description.trim(),
    };

    if (operationType === 'transferencia' && destination.trim()) {
      payload.destination = destination.trim();
    }

    this.submitOperation.emit(payload);
  }

  cancel(): void {
    this.cancelOperation.emit();
  }
}
