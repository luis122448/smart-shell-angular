import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { SharedBillingModule } from '@billing-modules/shared-billing/shared-billing.module';
import { TranslateModule } from '@ngx-translate/core';
import { DialogAllSellerComponent } from './components/dialog-all-seller/dialog-all-seller.component';
import { DialogCrudSellerComponent } from './components/dialog-crud-seller/dialog-crud-seller.component';

@NgModule({
  declarations: [DialogAllSellerComponent, DialogCrudSellerComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    SharedBillingModule,
    TranslateModule,
  ],
  exports: [DialogAllSellerComponent],
})
export class SellerModule {}
