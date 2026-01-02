import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { customError, form, minLength, pattern, required, schema, submit, Field } from '@angular/forms/signals';

import { delay, firstValueFrom, of } from 'rxjs';

import { Client, IClient } from '../../services/client';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'yves-add-client-form',
  imports: [
    FormsModule,
    Field,
    JsonPipe
  ],
  templateUrl: './add-client-form.html',
  styleUrl: './add-client-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddClientForm {
  private readonly clientService = inject(Client);
  protected readonly clientStatuses: IClient['status'][] = ['Active', 'Inactive', 'Prospect'];
  private readonly initialClientValue: IClient = { name: '', industry: '', status: 'Prospect' };
  protected readonly clientForm = form(
    signal<IClient>(this.initialClientValue),
    schema<IClient>((schemaPath) => {
      required(schemaPath.name, { message: 'Name is required' });
      required(schemaPath.industry, { message: 'Industry is required' });
      required(schemaPath.status, { message: 'Status is required' });
      minLength(schemaPath.name, 3, { message: 'Name must be at least 3 characters long' });
      minLength(schemaPath.industry, 3, { message: 'Industry must be at least 3 characters long' });
      pattern(schemaPath.status, /^(Active|Inactive|Prospect)$/, { message: 'Status must be Active, Inactive, or Prospect' });
    })
  );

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
