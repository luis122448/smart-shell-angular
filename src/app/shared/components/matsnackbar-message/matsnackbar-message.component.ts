import { Component, Inject } from '@angular/core';
import { faCircleCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';

@Component({
  selector: 'app-matsnackbar-message',
  templateUrl: './matsnackbar-message.component.html',
  styleUrls: ['./matsnackbar-message.component.scss']
})
export class MatsnackbarMessageComponent {

  faCircleCheck = faCircleCheck
  faXmark = faXmark

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: string,
    private snackBarRef: MatSnackBarRef<MatsnackbarMessageComponent>
  ){}

  onClose() {
    this.snackBarRef.dismiss();
  }

}
