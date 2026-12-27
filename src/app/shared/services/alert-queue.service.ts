import { Injectable } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Mensaje } from '../model/mensaje.model';
import {
  DialogErrorAlertComponent,
  MESSAGE_NO_REQUIRED_FIELDS,
} from '../components/dialog-error-alert/dialog-error-alert.component';

/**
 * Collects the alerts raised in the same tick (e.g. the header and the detail of a
 * document validating themselves at the same time) and shows them in ONE dialog,
 * instead of stacking several dialogs the user has to close one by one.
 */
@Injectable({ providedIn: 'root' })
export class AlertQueueService {
  private pending: Mensaje[] = [];
  private scheduled = false;

  constructor(private dialog: Dialog) {}

  show(data: Mensaje | { status?: number; message?: string; logMessage?: string; [key: string]: any }) {
    this.pending.push(data as Mensaje);
    if (!this.scheduled) {
      this.scheduled = true;
      setTimeout(() => this.flush());
    }
  }

  private flush() {
    const items = this.pending;
    this.pending = [];
    this.scheduled = false;
    if (items.length === 0) {
      return;
    }
    if (items.length === 1) {
      this.dialog.open(DialogErrorAlertComponent, { width: '400px', data: items[0] });
      return;
    }
    const messages = Array.from(new Set(items.map((item) => this.toText(item)).filter(Boolean)));
    const worst = Math.min(...items.map((item) => (item.no_required_fields ? -1 : item.status ?? -1)));
    this.dialog.open(DialogErrorAlertComponent, {
      width: '440px',
      data: {
        status: worst,
        message: 'Please review the following before continuing:',
        messages,
      },
    });
  }

  private toText(item: Mensaje): string {
    if (item.no_required_fields) {
      return Array.isArray(item.fields) && item.fields.length
        ? 'Complete the required fields: ' + item.fields.join(', ') + '.'
        : MESSAGE_NO_REQUIRED_FIELDS;
    }
    return item.message ?? '';
  }
}
