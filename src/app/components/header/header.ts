import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  goToHome(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Desplazamiento suave al inicio
  }
}
