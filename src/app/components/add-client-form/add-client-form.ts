import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { customError, form, minLength, pattern, required, schema, submit, Field, disabled } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

import { Client } from '../../services/client';

import { IClient, emptyAddress } from '../models/client/client.model';

import { AddClientAddress } from '../add-client-address/add-client-address';

@Component({
  selector: 'yves-add-client-form',
  imports: [
    FormsModule,
    Field,
    JsonPipe,
    AddClientAddress
  ],
  templateUrl: './add-client-form.html',
  styleUrl: './add-client-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddClientForm {
  private readonly clientService = inject(Client);
  protected readonly clientStatuses: IClient['status'][] = ['Active', 'Inactive', 'Prospect'];
  private readonly initialClientValue: IClient = {
    name: '',
    industry: '',
    status: 'Prospect',
    billingSameAsPrimary: false,
    primaryAddress: { ...emptyAddress() },
    billingAddress: { ...emptyAddress() },
  };
  protected readonly clientForm = form(
    signal<IClient>(this.initialClientValue),
    schema<IClient>((client) => {
      required(client.name, { message: 'Name is required' });
      required(client.industry, { message: 'Industry is required' });
      required(client.status, { message: 'Status is required' });
      required(client.primaryAddress.neighborhood, { message: 'Neighborhood is required' });
      minLength(client.name, 3, { message: 'Name must be at least 3 characters long' });
      minLength(client.industry, 3, { message: 'Industry must be at least 3 characters long' });
      pattern(client.status, /^(Active|Inactive|Prospect)$/, { message: 'Status must be Active, Inactive, or Prospect' });
      disabled(client.billingAddress, ({ valueOf }) => valueOf(client.billingSameAsPrimary));
    })
  );
  protected readonly derivedBillingAddress = computed(() => {
    const same = this.clientForm.billingSameAsPrimary().value();
    const primary = this.clientForm.primaryAddress().value();
    return same ? { ...primary } : { ...emptyAddress() };
  });

  onSameAsPrimaryChange(): void {
    this.clientForm.billingAddress().value.set(this.derivedBillingAddress());
  }

  onSubmit(): void {
    if (this.clientForm().invalid()) {
      this.clientForm().markAsTouched();
      return;
    }

    submit(this.clientForm, async (form) => {
      try {
        await this.clientService.addClient(form().value());
        this.clientForm().reset(this.initialClientValue);
        return null;
      } catch (error) {
        console.error('Error during form submission:', error);
        return customError({ message: 'Submission failed. Please try again.' });
      }
    });
  }
}
