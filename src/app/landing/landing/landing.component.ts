import {
  Component,
  inject,
} from '@angular/core';
import {
  Router,
  RouterLink,
  RouterModule,
} from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterModule,RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  private route=inject(Router)


  navigateToLogin(){
    console.log('Navigating to login');
    this.route.navigate(['/login']);
  }

}
