import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necesario para capturar lo que el usuario escribe
@Component({
  selector: 'app-contact',
  imports: [FormsModule], 
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  // Variables para capturar los datos
  nombre: string = '';
  celular: string = '';
  servicio: string = '';
  mensaje: string = '';

  enviarSolicitud() {
    const miNumero = "992171006"; // 👈 Sustituye con tu número real de WhatsApp
    
    // Construcción del mensaje con formato profesional
    const texto = `¡Hola IPConfig! %0A%0A` +
                  `Nueva Solicitud de Cotización%0A` +
                  `----------------------------%0A` +
                  `Nombre: ${this.nombre}%0A` +
                  `Celular: ${this.celular}%0A` +
                  `Servicio: ${this.servicio}%0A` +
                  `Mensaje: ${this.mensaje || 'Sin detalles adicionales'}`;

    const url = `https://wa.me/${miNumero}?text=${texto}`;
    
    // Abre WhatsApp en una pestaña nueva
    window.open(url, '_blank');
  }
}