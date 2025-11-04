import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-kultura',
  standalone: true,
  imports: [RouterLink, RouterModule, RouterOutlet],
  templateUrl: './kultura.component.html',
  styleUrl: './kultura.component.css'
})
export class KulturaComponent {

}
