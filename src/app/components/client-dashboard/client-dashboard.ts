import { Component, effect, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

import { debounceTime, distinctUntilChanged } from 'rxjs';

import { Client } from '../../services/client';
import { AddClientForm } from "../add-client-form/add-client-form";

@Component({
  selector: 'yves-client-dashboard',
  imports: [
    ReactiveFormsModule,
    JsonPipe,
    AddClientForm
  ],
  templateUrl: './client-dashboard.html',
  styleUrl: './client-dashboard.scss',
})
export class ClientDashboard {
  private readonly clientService = inject(Client);

  // searchQuery = signal(this.searchInput.value ?? '');
  // clientsResource = this.clientService.getClients(this.searchQuery);
  readonly searchInput = new FormControl('');
  readonly clientsResourceStore = this.clientService.clientsResource;
  readonly clients = this.clientService.clients;
  private readonly searchValue = toSignal(
    this.searchInput.valueChanges
      .pipe(
        debounceTime(600),
        distinctUntilChanged()
      ),
    { initialValue: this.searchInput.value ?? '' }
  );

  constructor() {
    effect(() => {
      this.clientService.searchQuery.set(this.searchValue() ?? '');
    })
  }

  onSearch(name: string) {
    this.clientService.searchQuery.set(name);
  }
}
