// src/app/reparacion-item.component.ts (o el nombre que estés usando)

import { Component, Input, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // Incluimos DatePipe por si lo usas en el HTML
import { Reparacion } from 'src/app/interfaces/reparacion'; 

// Importa CADA componente de Ionic que usas en la plantilla HTML
import { 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonCardContent,
    IonList, // Incluido por si usas la lista dentro de la tarjeta
    IonItem, // Incluido por si usas los items
    IonLabel,
    IonIcon
} from "@ionic/angular/standalone";

@Component({
    selector: 'app-reparacion-item', 
    templateUrl: './reparacion.component.html', 
    styleUrls: ['./reparacion.component.scss'], 
    standalone: true,

    
    imports: [
        CommonModule, 
        DatePipe,
        
      
        IonCard, 
        IonCardHeader, 
        IonCardTitle, 
        IonCardSubtitle, 
        IonCardContent,
        IonList, 
        IonItem, 
        IonLabel, 
        IonIcon
    ],
})
export class ReparacionItemComponent implements OnInit {
    
    @Input() reparacion!: Reparacion;

    constructor() { }

    ngOnInit() {
        // ...
    }
}