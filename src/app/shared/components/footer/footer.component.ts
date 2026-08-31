import { Component, input } from '@angular/core';

@Component({
  selector: 'app-shared-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly companyName = input('Banco MVP');
  readonly year = input(new Date().getFullYear().toString());
}
