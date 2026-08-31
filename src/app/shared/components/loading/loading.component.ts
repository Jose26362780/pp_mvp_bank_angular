import { Component, input } from '@angular/core';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';

@Component({
  selector: 'app-shared-loading',
  standalone: true,
  imports: [HlmSpinnerImports],
  templateUrl: './loading.component.html',
})
export class LoadingComponent {
  readonly label = input('Carregando...');
  readonly size = input(42);
}
