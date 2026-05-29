import { Component, OnInit } from '@angular/core';
import { DigimonService, Digimon, DigimonDetail } from '../services/digimon.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  digimons: Digimon[] = [];
  searchText: string = '';
  isLoading: boolean = true;

  constructor(private digimonService: DigimonService) {}

  ngOnInit(): void {
    this.loadDigimons();
  }

  /**
   * Carga la lista de Digimons desde la API REST.
   * Primero carga la lista rápidamente, luego enriquece con los niveles.
   */
  loadDigimons(): void {
    this.isLoading = true;
    this.digimonService.getDigimons(50).subscribe({
      next: (data: Digimon[]) => {
        this.digimons = data;
        this.isLoading = false;
        // Cargar los niveles de cada Digimon en segundo plano
        this.loadLevels();
      },
      error: (err) => {
        console.error('Error al cargar Digimons:', err);
        this.isLoading = false;
      }
    });
  }

  /**
   * Carga los niveles de cada Digimon consultando el detalle individual.
   * Se hace de forma progresiva para no saturar la API.
   */
  loadLevels(): void {
    this.digimons.forEach((digimon: Digimon, index: number) => {
      // Pequeño delay escalonado para no saturar la API
      setTimeout(() => {
        this.digimonService.getDigimonDetail(digimon.id).subscribe({
          next: (detail: DigimonDetail) => {
            if (detail.levels && detail.levels.length > 0) {
              this.digimons[index].level = detail.levels[0].level;
            } else {
              this.digimons[index].level = 'Unknown';
            }
          },
          error: () => {
            this.digimons[index].level = 'N/A';
          }
        });
      }, index * 100); // 100ms de delay entre cada petición
    });
  }

  /**
   * Método invocado por el ion-refresher (Pull-to-Refresh).
   * Recarga los datos desde la API y completa el evento del refresher.
   */
  doRefresh(event: any): void {
    this.digimonService.getDigimons(50).subscribe({
      next: (data: Digimon[]) => {
        this.digimons = data;
        event.target.complete();
        this.loadLevels();
      },
      error: (err) => {
        console.error('Error al recargar Digimons:', err);
        event.target.complete();
      }
    });
  }
}
