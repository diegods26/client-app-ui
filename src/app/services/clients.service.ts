import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from '../models/add-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientsService {

  baseUrl: string = 'http://localhost:8080/api/v1/clients';

  constructor(private http: HttpClient) {}

  addClient(client: Client): Observable<Client> {
    const url = `${this.baseUrl}/add-client`;
    return this.http.post<Client>(url, client);
  }

  listAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(this.baseUrl);
  }

}
