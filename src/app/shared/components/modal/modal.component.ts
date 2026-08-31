import { Component, input, output } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';

@Component({
  selector: 'app-shared-modal',
  standalone: true,
  imports: [HlmCardImports, HlmButtonImports],
  templateUrl: './modal.component.html',
})
export class ModalComponent {
  readonly visible = input(false);
  readonly title = input('');
  readonly confirmLabel = input('Confirmar');
  readonly cancelLabel = input('Cancelar');
  readonly showActions = input(true);

  readonly closed = output<void>();
  readonly confirmed = output<void>();

  close(): void {
    this.closed.emit();
  }

  confirm(): void {
    this.confirmed.emit();
  }
}
