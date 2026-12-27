import { Injectable } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Router } from '@angular/router';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faFilm, faFileInvoice, faPenToSquare, faChartLine, faFileLines, faUserTag, faCommentsDollar, faUsers,
  faCartFlatbed, faClipboardList, faIdBadge,
} from '@fortawesome/free-solid-svg-icons';
import { faBuilding } from '@fortawesome/free-regular-svg-icons';
import { BusinessPartner } from '@billing-models/business-partner.model';
import { DialogAllClienteComponent } from '@billing-module-business-partner/pages/dialog-all-cliente/dialog-all-cliente.component';
import { DialogCrudExchangeRateComponent } from '@billing-module-exchange-rate/pages/dialog-crud-exchange-rate/dialog-crud-exchange-rate.component';
import { DialogAllInventoryArticleComponent } from '../../billing/modules/inventory-article/components/dialog-all-inventario-articulo/dialog-all-inventario-articulo.component';
import { DialogAllListPriceComponent } from '@billing/modules/list-price/components/dialog-all-list-price/dialog-all-list-price.component';
import { DialogAllSellerComponent } from '@billing/modules/seller/components/dialog-all-seller/dialog-all-seller.component';
import { DialogDefaultConfig } from '@billing-utils/constants';

export interface SidebarSearchEntry {
  label: string;
  group: string;
  icon: IconDefinition;
  keywords: string;
  run: () => void;
}

/**
 * Opens the screens and maintenance dialogs reachable from both sidebars,
 * so the right sidebar menu and the left sidebar search use the same actions.
 */
@Injectable({ providedIn: 'root' })
export class SidebarActionsService {

  constructor(private dialog: Dialog, private router: Router) {}

  openBusinessPartner() {
    this.dialog.open<BusinessPartner>(DialogAllClienteComponent, DialogDefaultConfig);
  }

  openExchangeRate() {
    this.dialog.open(DialogCrudExchangeRateComponent, DialogDefaultConfig);
  }

  openArticle() {
    this.dialog.open(DialogAllInventoryArticleComponent, DialogDefaultConfig);
  }

  openListPrice() {
    this.dialog.open(DialogAllListPriceComponent, DialogDefaultConfig);
  }

  openSeller() {
    this.dialog.open(DialogAllSellerComponent, DialogDefaultConfig);
  }

  /** Everything the left sidebar search can find (screens + maintenance dialogs). */
  get searchEntries(): SidebarSearchEntry[] {
    const go = (url: string) => () => this.router.navigateByUrl(url);
    return [
      { label: 'Tutorial', group: 'Screen', icon: faFilm, keywords: 'tutorial home dashboard inicio video', run: go('/billing/dashboard') },
      { label: 'Invoice Receipt', group: 'Billing', icon: faFileInvoice, keywords: 'invoice receipt factura boleta comprobante sale venta billing', run: go('/billing/invoice-receipt') },
      { label: 'Internal Guide', group: 'Billing', icon: faPenToSquare, keywords: 'internal guide guia interna kardex movement movimiento', run: go('/billing/internal-guide') },
      { label: 'Inventory Taking', group: 'Billing', icon: faChartLine, keywords: 'inventory taking toma inventario stock count', run: go('/billing/inventory-taking') },
      { label: 'Company', group: 'Configuration', icon: faBuilding, keywords: 'company empresa configuration configuracion settings', run: go('/configuration/principal') },
      { label: 'Serie / Document', group: 'Configuration', icon: faFileLines, keywords: 'serie series document documento correlative numeracion', run: go('/configuration/serie') },
      { label: 'Credits', group: 'Screen', icon: faUserTag, keywords: 'credits creditos contact contacto author autor', run: go('/configuration/credits') },
      { label: 'Exchange Rate', group: 'Maintenance', icon: faCommentsDollar, keywords: 'exchange rate tipo de cambio currency moneda dollar', run: () => this.openExchangeRate() },
      { label: 'Clients / Business Partners', group: 'Maintenance', icon: faUsers, keywords: 'client clients customer business partner cliente proveedor supplier razon social', run: () => this.openBusinessPartner() },
      { label: 'Inventory and Articles', group: 'Maintenance', icon: faCartFlatbed, keywords: 'article articles articulo product producto item inventory inventario', run: () => this.openArticle() },
      { label: 'Price Lists', group: 'Maintenance', icon: faClipboardList, keywords: 'price list lista de precios prices precio', run: () => this.openListPrice() },
      { label: 'Seller', group: 'Maintenance', icon: faIdBadge, keywords: 'seller sellers vendedor salesman', run: () => this.openSeller() },
    ];
  }
}
