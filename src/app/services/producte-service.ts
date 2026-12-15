import { Injectable } from '@angular/core';
import { Producte } from '../interfaces/producte';
import { PRODUCTES } from '../bindings/botiga/data/producte/producte';


// injectable es equivalent al component 
@Injectable({
  providedIn: 'root',
})
export class ProducteService {

  // en el servei van totes les dades

  private productes: Producte[] = PRODUCTES; 

  constructor() {
    console.log('SERVEI DE PRODUCTES CREAT'); // per veure quantes vegades es crea 
  }

  getAll(): Producte[] {
    return this.productes;
  }

  getById(id: number): Producte | undefined {
    return this.productes.find(p => p.id === id);
  }
  

  afegir(dades: Omit<Producte, 'id'>): Producte { // omit rep el producte sense un dels valors 
    const nouId = Math.max(0, ...this.productes.map(p => p.id)) + 1;
    this.productes.push({id: nouId, ...dades});
    return {id: nouId, ...dades};
  }

  eliminar(id: number): void {
    this.productes = this.productes.filter(p => p.id !== id);
  }

  get ProducteCategorias(): string[] {
    const categories = this.productes.map(p => p.categoria);
    return Array.from(new Set(categories)); // elimina duplicats
  }

  productesEsgotats(): Producte[] {
    return this.productes.filter(p => p.estoc === 0);
  }
  
  productesDisponibles(): Producte[] {
    return this.productes.filter(p => p.estoc > 0);
  }

  


}
