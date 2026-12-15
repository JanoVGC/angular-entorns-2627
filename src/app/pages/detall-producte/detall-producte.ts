import { Component , Input} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producte } from '../../interfaces/producte';
import { PRODUCTES } from '../../bindings/botiga/data/producte/producte';
import { NgClass } from '@angular/common';
import { ProducteService } from '../../services/producte-service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-detall-producte',
  imports: [RouterLink, NgClass],
  templateUrl: './detall-producte.html',
  styleUrl: './detall-producte.css',
})
export class DetallProducte {

  @Input() id = '';
  private producteService = inject(ProducteService);

  get producte(): Producte | undefined {
    return this.producteService.getById(Number(this.id));
  }

}
