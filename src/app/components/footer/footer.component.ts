import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NAV_LINKS } from '../navigation-links/navigation-links.component';

@Component({
  selector: 'app-footer',
  templateUrl: 'footer.component.html',
  styleUrl: 'footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly links = NAV_LINKS;
}
