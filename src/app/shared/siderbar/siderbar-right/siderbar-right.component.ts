import { Component } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faMagnifyingGlass, faUsers, faCartFlatbed, faCommentsDollar, faIdBadge,
  faClipboardList, faTruckArrowRight, faCreditCard, faSquareXmark, faRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';
import { Dialog } from '@angular/cdk/dialog';
import { DialogDeleteQuestionComponent } from '@shared-components/dialog-delete-question/dialog-delete-question.component';
import { AuthService } from 'src/app/auth/services/auth.service';
import { Router } from '@angular/router';
import { DialogErrorAlertComponent } from '@shared/components/dialog-error-alert/dialog-error-alert.component';
import { SidebarActionsService } from '../sidebar-actions.service';

interface SidebarMenuItem {
  label: string; // i18n key
  icon: IconDefinition;
  action: () => void;
  soon?: boolean;
}

@Component({
  selector: 'app-siderbar-right',
  templateUrl: './siderbar-right.component.html',
  styleUrls: ['./siderbar-right.component.scss']
})
export class SiderbarRightComponent {

  faMagnifyingGlass = faMagnifyingGlass
  faUsers = faUsers
  faCartFlatbe = faCartFlatbed
  faCommentsDollar = faCommentsDollar
  faIdBadge = faIdBadge
  faClipboardList = faClipboardList
  faCreditCard = faCreditCard
  faTruckArrowRight = faTruckArrowRight
  faSquareXmark = faSquareXmark
  faRightFromBracket = faRightFromBracket
  openSidebar = false;

  maintenanceItems: SidebarMenuItem[] = [
    { label: 'EXCHANGE_RATE', icon: faCommentsDollar, action: () => this.openDialogExchangeRate() },
    { label: 'CLIENTS_BUSINESS_PARTNERS', icon: faUsers, action: () => this.openDialogBusinessPartner() },
    { label: 'INVENTORY_AND_ARTICLES', icon: faCartFlatbed, action: () => this.openDialogArticle() },
    { label: 'PRICE_LISTS', icon: faClipboardList, action: () => this.openDialogListPrice() },
    { label: 'TRANSPORT', icon: faTruckArrowRight, action: () => this.openDialogTransport(), soon: true },
    { label: 'SELLER', icon: faIdBadge, action: () => this.openDialogSeller() },
    { label: 'PAYMENT_CONDITION', icon: faCreditCard, action: () => this.openDialogPaymentCondition(), soon: true },
  ];

  constructor(
    private dialog: Dialog,
    private authService: AuthService,
    private router: Router,
    private sidebarActions: SidebarActionsService,
  ){}

  openDialogBusinessPartner(){
    this.sidebarActions.openBusinessPartner();
  }

  openDialogExchangeRate(){
    this.sidebarActions.openExchangeRate();
  }

  openDialogArticle(){
    this.sidebarActions.openArticle();
  }

  openDialogListPrice(){
    this.sidebarActions.openListPrice();
  }

  openDialogTransport(){
    this.dialog.open(DialogErrorAlertComponent,{
      width: '400px',
      data: { status: -1, message: 'This option is not available yet.' }
    })
  }

  openDialogSeller(){
    this.sidebarActions.openSeller();
  }

  openDialogPaymentCondition(){
    this.dialog.open(DialogErrorAlertComponent,{
      width: '400px',
      data: { status: -1, message: 'This option is not available yet.' }
    })
  }

  openDialogSesion(){
    const dialogCloseSesion = this.dialog.open(DialogDeleteQuestionComponent,{
      width: '400px',
      data: { status: -1, message: 'Are you sure you want to sign off?' }
    })
    dialogCloseSesion.closed
    .subscribe(data =>{
      if (data) {
        this.authService.postLogout()
        this.router.navigate(['/login'])
      }
    })
  }
}
