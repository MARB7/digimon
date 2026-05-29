import { Pipe, PipeTransform } from '@angular/core';
import { Digimon } from '../services/digimon.service';

@Pipe({
  name: 'filterDigimon',
  standalone: false
})
export class FilterDigimonPipe implements PipeTransform {
  /**
   * Filtra un arreglo de Digimons por nombre de forma local.
   * @param items Lista de Digimons a filtrar
   * @param searchText Texto ingresado en el ion-searchbar
   * @returns Lista filtrada de Digimons que coinciden con el texto de búsqueda
   */
  transform(items: Digimon[] | null, searchText: string): Digimon[] {
    if (!items) {
      return [];
    }
    if (!searchText || searchText.trim() === '') {
      return items;
    }
    searchText = searchText.toLowerCase().trim();
    return items.filter((item: Digimon) =>
      item.name.toLowerCase().includes(searchText)
    );
  }
}
