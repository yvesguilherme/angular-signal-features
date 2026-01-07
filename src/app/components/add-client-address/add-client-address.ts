import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Field, FieldTree } from '@angular/forms/signals';

import { IClientAddress } from '../models/client/client.model';

@Component({
  selector: 'yves-add-client-address',
  imports: [
    Field
  ],
  templateUrl: './add-client-address.html',
  styleUrl: './add-client-address.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddClientAddress {
  title = input<string>('Address');
  group = input<FieldTree<IClientAddress, string>>();
}
