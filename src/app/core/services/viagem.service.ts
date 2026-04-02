import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ViagemService {

  private readonly API = 'http://localhost:8080/viagens';

  constructor(private http: HttpClient) {}

  // ================= CRUD =================

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.API);
  }

  buscarPorId(id: number): Observable<any> {
    return this.http.get<any>(`${this.API}/${id}`);
  }

  salvar(viagem: any): Observable<any> {
    return this.http.post(this.API, viagem);
  }

  atualizar(id: number, viagem: any): Observable<any> {
    return this.http.put(`${this.API}/${id}`, viagem);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }

  // ================= RELATÓRIOS =================

  relatorios(veiculoId?: number): Observable<any> {
    let params = new HttpParams();

    if (veiculoId) {
      params = params.set('veiculoId', veiculoId);
    }

    return this.http.get(`${this.API}/relatorios`, { params });
  }

  // ================= FILTROS (EVOLUÇÃO) =================

  filtrarPorPeriodo(dataInicio: string, dataFim: string): Observable<any[]> {
    let params = new HttpParams()
      .set('dataInicio', dataInicio)
      .set('dataFim', dataFim);

    return this.http.get<any[]>(`${this.API}/filtro`, { params });
  }

  getDashboard() {
  return this.http.get('http://localhost:8080/dashboard');
}

}