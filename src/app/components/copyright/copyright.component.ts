import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The church is in Virginia, so the copyright year rolls over at midnight Eastern time. */
const CHURCH_TIME_ZONE = 'America/New_York';

/** Current calendar year in Eastern time, regardless of the visitor's own time zone. */
export function currentEasternYear(now: Date = new Date()): number {
  return Number(
    new Intl.DateTimeFormat('en-US', { timeZone: CHURCH_TIME_ZONE, year: 'numeric' }).format(now),
  );
}

@Component({
  selector: 'app-copyright',
  templateUrl: 'copyright.component.html',
  styleUrl: 'copyright.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Copyright {
  protected readonly currentYear = currentEasternYear();
}
