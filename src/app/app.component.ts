import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router'; 
import { 
  IonApp, 
  IonRouterOutlet, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular/standalone'; 
import { NgFor } from '@angular/common';


interface Reparacion {
    id: number;
    cliente: string;
    vehiculo: string;
    modelo: string;
    estado: string;
    descripcion: string;
    fotoUrl: string;
}

@Component({
  
  selector: 'app-root', 
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true, 
  imports: [
    IonCardContent, 
    IonCardSubtitle, 
    IonCardTitle, 
    IonCardHeader, 
    IonCard, 
    CommonModule, 
    RouterOutlet,
    IonApp, 
    IonRouterOutlet, 
    NgFor
  ],
})
export class AppComponent {

  reparaciones: Reparacion[] = [
    {
      id: 101,
      cliente: 'Juan Pérez',
      vehiculo: 'Ford Focus',
      modelo: '2018',
      estado: 'Pendiente',
      descripcion: 'Revisión y cambio de aceite de rutina, más verificación de frenos.',
      fotoUrl: 'assets/imagenes/fordfocus.jpg'
    },
    {
      id: 102,
      cliente: 'Ana García',
      vehiculo: 'Toyota Corolla',
      modelo: '2022',
      estado: 'En Proceso',
      descripcion: 'Cambio de neumáticos, alineación y balanceo.',
      fotoUrl: 'assets/imagenes/toyotacorolla.jpg'
    },
    {
      id: 103,
      cliente: 'Luis Martínez',
      vehiculo: 'BMW X5',
      modelo: '2015',
      estado: 'Finalizada',
      descripcion: 'Reparación de la transmisión automática y cambio de filtro.',
      fotoUrl: 'assets/imagenes/bmw x5.jpg'
    }

  ];

  constructor() {
    console.log('Aplicación iniciada.');
  }
}



