import { HttpClient } from '@angular/common/http';
import { effect, inject, Injectable, ResourceRef, signal, Signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

import { firstValueFrom, Observable, retry } from 'rxjs';

import { IClient } from '../components/models/client/client.model';

@Injectable({
  providedIn: 'root',
})
export class Client {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `http://localhost:3000/clients`;

  readonly searchQuery = signal<string>('');
  // store-based method
  readonly clientsResource = rxResource({
    params: () => ({ name: this.searchQuery().trim() }),
    stream: ({ params }) => {
      return this.httpClient
        .get<IClient[]>(this.apiUrl, { params })
        .pipe(retry(3));
    },
    defaultValue: [],
  });
  readonly clients = this.clientsResource.value;

  // Observable-based method
  getClients(param: Signal<string>): ResourceRef<IClient[]> {
    return rxResource({
      params: () => ({ name: param ? param().trim() : '' }),
      stream: ({ params }) => {
        return this.httpClient
          .get<IClient[]>(this.apiUrl, { params })
          .pipe(retry(3));
      },
      defaultValue: [],
    });
  }

  async addClient(client: IClient): Promise<IClient> {
    const created = await firstValueFrom(
      this.httpClient
        .post<IClient>(this.apiUrl, client)
        .pipe(retry(3))
    );

    this.clientsResource.reload();
    return created;
  }
}
