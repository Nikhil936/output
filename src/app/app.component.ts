import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AccessControlComponent } from './components/access-control/access-control.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AccessControlComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'test-app';
}
