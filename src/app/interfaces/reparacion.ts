export interface Reparacion {
  id: number;
  cliente: string; 
  vehiculo: string;
  modelo: string; 
  descripcion: string;
  fechaIngreso: Date; 
  estado: 'Pendiente' | 'En Progreso' | 'En Espera de Piezas' | 'Finalizada'; 
  costoEstimado: number; 
  completada: boolean;
}