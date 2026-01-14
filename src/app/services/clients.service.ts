import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from '../models/add-client';
import { Observable } from 'rxjs';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ClientsService {

  baseUrl: string = `${environment.apiUrl}/api/v1/clients`;

  constructor(private http: HttpClient) {}

  addClient(client: Client): Observable<any> {
    const url = `${this.baseUrl}/add-client`;
    return this.http.post<any>(url, client);
  }

  listAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(this.baseUrl);
  }

}
