import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Copyright } from '../../components/copyright/copyright.component';
import { Footer } from '../../components/footer/footer.component';
import { Navbar } from '../../components/navbar/navbar.component';
import { BELIEFS } from './beliefs';

@Component({
  selector: 'app-home',
  imports: [Navbar, Footer, Copyright],
  templateUrl: 'home.component.html',
  styleUrl: 'home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly beliefs = BELIEFS;
}
