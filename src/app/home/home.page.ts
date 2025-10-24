import { Component } from '@angular/core';
import { Reparacion } from '../interfaces/reparacion';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard } from "@ionic/angular/standalone";
import { AppComponent } from "../app.component";
import { ReparacionItemComponent } from "../components/reparaciones/reparacion.component";


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonCard, IonHeader, IonToolbar, IonTitle, IonContent, AppComponent, ReparacionItemComponent],
})
export class HomePage {
  
  
  public listaReparaciones: Reparacion[] = [
    {
      id: 101,
      cliente: 'Juan Pérez',
      vehiculo: 'Automóvil',
      modelo: 'Nissan Versa',
      descripcion: 'Falla...',
      fechaIngreso: new Date('2025-10-10'),
      estado: 'En Progreso',
      costoEstimado: 350.00,
      completada: false
    },
    
  ];

  constructor() {}
}