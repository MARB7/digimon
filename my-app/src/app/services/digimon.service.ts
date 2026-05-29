import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Interfaz para cada elemento del listado principal
export interface DigimonListItem {
  id: number;
  name: string;
  href: string;
  image: string;
}

// Interfaz para la respuesta paginada del endpoint de listado
export interface DigimonListResponse {
  content: DigimonListItem[];
  pageable: {
    currentPage: number;
    elementsOnPage: number;
    totalElements: number;
    totalPages: number;
    previousPage: string;
    nextPage: string;
  };
}

// Interfaz para el detalle individual de un Digimon
export interface DigimonDetail {
  id: number;
  name: string;
  images: { href: string; transparent: boolean }[];
  levels: { id: number; level: string }[];
  types: { id: number; type: string }[];
  attributes: { id: number; attribute: string }[];
}

// Interfaz enriquecida
export interface Digimon {
  id: number;
  name: string;
  image: string;
  level: string;
}

@Injectable({
  providedIn: 'root'
})
export class DigimonService {
  private apiUrl = 'https://digi-api.com/api/v1/digimon';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene la lista de Digimons desde el endpoint paginado.
   * Usa el operador pipe map de RxJS para transformar la respuesta.
   */
  getDigimons(pageSize: number = 50): Observable<Digimon[]> {
    return this.http.get<DigimonListResponse>(`${this.apiUrl}?pageSize=${pageSize}`).pipe(
      map((response: DigimonListResponse) => {
        return response.content.map((item: DigimonListItem) => ({
          id: item.id,
          name: item.name,
          image: item.image,
          level: 'Cargando...'
        }));
      })
    );
  }

  /**
   * Obtiene el detalle individual de un Digimon por su ID.
   * Retorna el nivel (level) del Digimon.
   */
  getDigimonDetail(id: number): Observable<DigimonDetail> {
    return this.http.get<DigimonDetail>(`${this.apiUrl}/${id}`);
  }
}
