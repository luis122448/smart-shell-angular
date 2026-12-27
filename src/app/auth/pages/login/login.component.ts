import { Component } from '@angular/core';
import { faGithub, faLinkedin, faWhatsapp, faWhatsappSquare, faTelegram } from '@fortawesome/free-brands-svg-icons';
import {
  faCode, faGlobe, faFolderOpen, faFileInvoiceDollar, faBoxesStacked, faFilePdf, faLayerGroup,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  faGitHub = faGithub;
  faLinkedin = faLinkedin;
  faCode = faCode;
  faWhatsapp = faWhatsapp;
  faGlobe = faGlobe;
  faWhatsappSquare = faWhatsappSquare;
  faTelegram = faTelegram;
  faFolderOpen = faFolderOpen;

  year = new Date().getFullYear();
  version = '1.0';

  features = [
    { icon: faFileInvoiceDollar, label: 'Invoices, receipts and internal guides' },
    { icon: faBoxesStacked, label: 'Inventory, articles and price lists' },
    { icon: faFilePdf, label: 'PDF reports and Excel import / export' },
    { icon: faLayerGroup, label: 'Spring Boot + Angular + PostgreSQL stack' },
  ];

  techs = [
    { label: 'Angular', icon: 'assets/svg/angular-icon.svg', repo: 'https://github.com/luis122448/smart-shell-angular' },
    { label: 'Spring Boot', icon: 'assets/svg/springio-icon.svg', repo: 'https://github.com/luis122448/smart-shell-springboot' },
    { label: 'PostgreSQL', icon: 'assets/svg/postgresql-icon.svg', repo: 'https://github.com/luis122448/smart-shell-postgres' },
    { label: 'MongoDB', icon: 'assets/svg/mongodb-icon.svg', repo: 'https://github.com/luis122448/smart-shell-mongo' },
    { label: 'Redis', icon: 'assets/svg/redis-icon.svg', repo: 'https://github.com/luis122448/smart-shell-redis' },
  ];
}
