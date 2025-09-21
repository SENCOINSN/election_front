import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MainComponent } from '../dashboard/main/main.component';
import { NavComponent } from '../dashboard/nav/nav.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [NavComponent,MainComponent,RouterOutlet],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

}
