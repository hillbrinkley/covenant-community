import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface NavLink {
  label: string;
  target: string;
}

/** In-page sections, shared by the header and the footer. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Sermons', target: 'services' },
  { label: 'Location', target: 'location' },
  { label: 'About', target: 'about' },
  { label: 'Beliefs', target: 'statement' },
];

@Component({
  selector: 'navigation-links',
  templateUrl: 'navigation-links.component.html',
  styleUrl: 'navigation-links.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationLinks {
  readonly rootClassName = input('');
  /** Fires after a link is chosen, so the mobile menu can close. */
  readonly navigate = output<void>();

  protected readonly links = NAV_LINKS;
}
