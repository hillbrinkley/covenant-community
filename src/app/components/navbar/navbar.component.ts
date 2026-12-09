import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';

import { NavigationLinks } from '../navigation-links/navigation-links.component';

@Component({
  selector: 'app-navbar',
  imports: [NavigationLinks],
  templateUrl: 'navbar.component.html',
  styleUrl: 'navbar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  private readonly document = inject(DOCUMENT);
  protected readonly menuOpen = signal(false);

  protected setMenuOpen(open: boolean): void {
    this.menuOpen.set(open);
    // Stop the page behind the mobile menu from scrolling (only applied below 767px).
    this.document.body.classList.toggle('lock-scroll', open);
  }
}
