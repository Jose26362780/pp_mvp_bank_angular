import { Component, computed, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLandmark } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';

export interface NavbarItem {
  label: string;
  route?: string;
  icon?: string;
}

@Component({
  selector: 'app-shared-navbar',
  standalone: true,
  imports: [NgIcon, RouterLink, RouterLinkActive, HlmButtonImports],
  providers: [provideIcons({ lucideLandmark })],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly brand = input('Banco');
  readonly items = input<NavbarItem[]>([]);
  readonly activeItem = input('');

  readonly itemSelected = output<NavbarItem>();

  readonly navItems = computed(() => this.items());

  selectItem(item: NavbarItem): void {
    this.itemSelected.emit(item);
  }
}
