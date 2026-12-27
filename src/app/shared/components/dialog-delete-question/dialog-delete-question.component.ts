import { Component, Inject } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { faTrashArrowUp, faTrash, faCircleXmark, faCircleQuestion } from '@fortawesome/free-solid-svg-icons';
import { Mensaje } from '../../model/mensaje.model';

@Component({
  selector: 'app-dialog-delete-question',
  templateUrl: './dialog-delete-question.component.html',
  styleUrls: ['./dialog-delete-question.component.scss']
})
export class DialogDeleteQuestionComponent {

  faTrashArrowUp = faTrashArrowUp
  faTrash = faTrash
  faCircleXmark = faCircleXmark
  faCircleQuestion = faCircleQuestion
  mensaje: Mensaje = {
    status: -3,
    message: 'Something went wrong while processing your request. Please try again.'
  }

  constructor(
    private dialogRef: DialogRef,
    @Inject(DIALOG_DATA) private data: Mensaje
  ){
    this.mensaje = data
  }

  /**
   * This dialog is reused for deletions, reactivations and other confirmations (e.g. sign off).
   * The callers' status codes are not consistent, so the kind is taken from the message.
   */
  get kind(): 'delete' | 'reactivate' | 'confirm' {
    const message = this.mensaje?.message ?? '';
    if (/^\s*(re-?activate|restore)/i.test(message)) return 'reactivate';
    if (/^\s*delete/i.test(message)) return 'delete';
    return 'confirm';
  }

  closeDialog(data: boolean){
    this.dialogRef.close(data)
  }
}
