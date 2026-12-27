import { Component} from '@angular/core';
import { TranslateConfigurationService } from './configuration/services/translate-configuration.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent{
  title = 'SmartShell';

  // Injecting the service sets ngx-translate's default/current language ('en') at startup
  constructor(private translateConfigurationService: TranslateConfigurationService) {}
}
