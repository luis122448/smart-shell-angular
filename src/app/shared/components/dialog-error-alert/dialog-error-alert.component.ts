import { Component, Inject } from '@angular/core';
import { Dialog, DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Mensaje } from '../../model/mensaje.model';
import {
  faCircleXmark,
  faCircleExclamation,
  faCircleInfo,
  faCircleMinus,
  faTriangleExclamation,
  faChevronDown,
  faCopy,
  faCheck,
} from '@fortawesome/free-solid-svg-icons';

// User-facing messages follow one standard: sentence case, what happened + what to do.
// Technical details (logMessage) are only shown behind the "Details" button.
export const MESSAGE_NODATAFOUND = 'No records match your search.';
export const MESSAGE_ONLY_ONE_CRITERION =
  'Use only one search criterion at a time.';
export const MESSAGE_NO_FILE_SELECTED = 'Select a file first.';
export const MESSAGE_NO_REQUIRED_FIELDS = 'Complete the required fields (*) before continuing.';
export const MESSAGE_UNKNOWN_ERROR =
  'Something went wrong while processing your request. Please try again; if it persists, contact support.';

@Component({
  selector: 'app-dialog-error-alert',
  templateUrl: './dialog-error-alert.component.html',
  styleUrls: ['./dialog-error-alert.component.scss'],
})
export class DialogErrorAlertComponent {
  faCircleXmark = faCircleXmark;
  faCircleExclamation = faCircleExclamation;
  faCircleInfo = faCircleInfo;
  faCircleMinus = faCircleMinus;
  faTriangleExclamation = faTriangleExclamation;
  faChevronDown = faChevronDown;
  faCopy = faCopy;
  faCheck = faCheck;

  showDetails = false;
  copied = false;

  varInfo: boolean = false;
  varWarning: boolean = false;
  varError: boolean = false;

  mensaje: Mensaje = {
    status: -3,
    message: 'Something went wrong while processing your request. Please try again.',
  };

  constructor(
    private dialogRef: DialogRef,
    @Inject(DIALOG_DATA) private data: Mensaje
  ) {
    if (data.minimum_length) {
      this.mensaje = {
        status: -1,
        message: 'Enter at least ' + data.minimum_length + ' characters',
      };
    } else if (data.no_data_found) {
      this.mensaje = {
        status: -1,
        message: MESSAGE_NODATAFOUND,
        logMessage: MESSAGE_NODATAFOUND,
      };
    } else if (data.only_one_criterion) {
      this.mensaje = {
        status: -1,
        message: MESSAGE_ONLY_ONE_CRITERION,
        logMessage: MESSAGE_ONLY_ONE_CRITERION,
      };
    } else if (data.no_file_selected) {
      this.mensaje = {
        status: -1,
        message: MESSAGE_NO_FILE_SELECTED,
        logMessage: MESSAGE_NO_FILE_SELECTED,
      };
    } else if (data.no_required_fields) {
      this.mensaje = {
        status: -1,
        message: Array.isArray(this.data.fields) && this.data.fields.length
          ? 'Complete the required fields: ' + this.data.fields.join(', ') + '.'
          : MESSAGE_NO_REQUIRED_FIELDS,
      };
    } else if (Array.isArray(data.messages) && data.messages.length) {
      this.mensaje = { status: data.status === -2 ? -1 : data.status ?? -1, message: data.message, messages: data.messages };
    } else if (data.status !== undefined && data.status !== null && data.message) {
      // Business-rule / validation errors from the API (-2) are warnings the user can fix
      this.mensaje = { ...data, status: data.status === -2 ? -1 : data.status };
    } else {
      this.mensaje = {
        status: -3,
        message: MESSAGE_UNKNOWN_ERROR,
        logMessage: 'The API response has no status/message',
      };
    }
    // Only offer "Details" when they add something to the message
    if (this.mensaje.logMessage && this.mensaje.logMessage.trim() === this.mensaje.message?.trim()) {
      this.mensaje.logMessage = undefined;
    }
  }

  get title(): string {
    switch (this.mensaje.status) {
      case 1:
      case 0:
        return 'Information';
      case -1:
        return 'Please check';
      case -401:
        return 'Session expired';
      case -403:
        return 'Access denied';
      default:
        return 'Something went wrong';
    }
  }

  /** Visual tone by status: 1/0 information, -1 (and business rules -2) warning, others error */
  get tone(): 'info' | 'warning' | 'error' {
    const status = this.mensaje.status;
    if (status === 1 || status === 0) return 'info';
    if (status === -1) return 'warning';
    return 'error';
  }

  get toneIcon() {
    return this.tone === 'info'
      ? this.faCircleInfo
      : this.tone === 'warning'
        ? this.faTriangleExclamation
        : this.faCircleXmark;
  }

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }

  copyDetails() {
    const text = `${this.mensaje.message}\n${this.mensaje.logMessage ?? ''}`;
    navigator.clipboard?.writeText(text).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    });
  }

  onClose() {
    this.dialogRef.close();
  }

  onWarning() {
    this.varWarning = !this.varWarning;
  }

  onReport() {
    this.varError = !this.varError;
  }
}
