import { Component, input, output } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

@Component({
  selector: 'app-shared-button',
  standalone: true,
  imports: [HlmButtonImports],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly label = input('');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly variant = input<ButtonVariant>('primary');
  readonly disabled = input(false);
  readonly fullWidth = input(false);

  readonly clicked = output<void>();

  onClick(): void {
    if (!this.disabled()) {
      this.clicked.emit();
    }
  }
}
