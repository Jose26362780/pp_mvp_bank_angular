import { Component } from '@angular/core';
import { NavbarComponent, NavbarItem } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
})
export class App {
  readonly navItems: NavbarItem[] = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Depósito', route: '/deposit' },
    { label: 'Saque', route: '/withdraw' },
    { label: 'Transferência', route: '/transfer' },
    { label: 'Extrato', route: '/statement' },
  ];
}
