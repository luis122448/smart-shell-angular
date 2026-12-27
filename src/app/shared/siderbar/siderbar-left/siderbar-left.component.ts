import { Component, OnInit } from '@angular/core';
import {
  faXmark,
  faPenToSquare,
  faChartLine,
  faFileInvoice,
  faShop,
  faGears,
  faUserTag,
  faMagnifyingGlass,
  faFilm,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons';
import { faGithubSquare, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { faBuilding } from '@fortawesome/free-regular-svg-icons';
import { User } from '@billing-models/user.model';
import { IMAGENOUPLOAD } from '@billing-utils/constants';
import { DefaultValuesService } from 'src/app/auth/services/default-values.service';
import { UserService } from '@billing-services/user.service';
import { SidebarActionsService, SidebarSearchEntry } from '../sidebar-actions.service';

/** Public demo accounts shown with a "Demo profile" badge */
const DEMO_USERS = ['ADMIN', 'TEST'];

@Component({
  selector: 'app-siderbar-left',
  templateUrl: './siderbar-left.component.html',
  styleUrls: ['./siderbar-left.component.scss'],
})
export class SiderbarLeftComponent implements OnInit {
  faMagnifyingGlass = faMagnifyingGlass;
  faGithubSquare = faGithubSquare;
  faLinkedin = faLinkedin;
  faChevronDown = faChevronDown;
  searchQuery = '';
  searchFocused = false;
  searchIndex = 0;
  searchResults: SidebarSearchEntry[] = [];
  openSidebar = false;
  baseUrl: string;
  user: User | undefined | null = null;
  imageArticleURL = IMAGENOUPLOAD;
  stackTechs: string[] = ['angular', 'springio'];
  stackTechsDisplay: string[] = ['postgresql', 'mongodb', 'redis'];

  menuSidebar = [
    {
      rotulo: 'Tutorial',
      id: '',
      link: 'billing/dashboard',
      icon: faFilm,
      subMenu: [],
      open: false,
    },
    {
      rotulo: 'Billing',
      id: '',
      link: '',
      icon: faShop,
      subMenu: [
        {
          rotulo: 'Invoice Receipt',
          id: '',
          link: 'billing/invoice-receipt',
          icon: faFileInvoice,
        },
        {
          rotulo: 'Internal Guide',
          id: '',
          link: 'billing/internal-guide',
          icon: faPenToSquare,
        },
        {
          rotulo: 'Inventory Taking',
          id: '',
          link: 'billing/inventory-taking',
          icon: faChartLine,
        }
      ],
      open: false,
    },
    {
      rotulo: 'Configuration',
      id: '',
      link: '',
      icon: faGears,
      subMenu: [
        {
          rotulo: 'Company',
          id: '',
          link: 'configuration/principal',
          icon: faBuilding,
        },
        {
          rotulo: 'Serie / Document',
          id: '',
          link: 'configuration/serie',
          icon: faFileInvoice,
        },
      ],
      open: false,
    },
    {
      rotulo: 'Credits',
      id: '',
      link: 'configuration/credits',
      icon: faUserTag,
      subMenu: [],
      open: false,
    },
  ];

  constructor(
    private router: Router,
    private location: Location,
    private defaultValuesService: DefaultValuesService,
    private userService: UserService,
    private sidebarActions: SidebarActionsService,
  ) {
    this.baseUrl = this.location.prepareExternalUrl('/');
    this.user = this.defaultValuesService.getLocalStorageValue('user')[0];
    if (this.user?.image) {
      this.imageArticleURL = `data:image/webp;base64,${this.user?.image}`;
    }
  }
  ngOnInit(): void {
    if (!this.user) {
      this.userService.getProfile().subscribe({
        next: (data) => {
          this.user = data.object;
          if (this.user?.image) {
            this.imageArticleURL = `data:image/webp;base64,${this.user?.image}`;
          }
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
  }

  toRedirec(path: string) {
    const redirectUrl = `${this.baseUrl}/${path}`; // Construir la URL de redirección
    this.router.navigateByUrl(redirectUrl); // Redirigir a la URL especificada
  }

  get hasImage(): boolean {
    return !!this.user?.image;
  }

  get displayName(): string {
    const name = [this.user?.nombre, this.user?.apepat, this.user?.apemat]
      .map((part) => (part ?? '').trim())
      .filter((part) => part.length > 0)
      .join(' ');
    return name || this.user?.coduser || 'Guest';
  }

  get initials(): string {
    const words = this.displayName.split(/\s+/).filter((w) => w.length > 0);
    return words.slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';
  }

  get isDemoProfile(): boolean {
    return DEMO_USERS.includes((this.user?.coduser ?? '').toUpperCase());
  }

  isGroupActive(item: { subMenu: { link: string }[] }): boolean {
    return item.subMenu.some((sub) => this.router.url.startsWith('/' + sub.link));
  }

  // Menu search: matches every typed word against label, group and keywords (accent-insensitive)
  private normalize(text: string): string {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  onSearchInput(value: string) {
    this.searchQuery = value;
    this.searchIndex = 0;
    const words = this.normalize(value).split(/\s+/).filter((w) => w.length > 0);
    this.searchResults = words.length === 0 ? [] : this.sidebarActions.searchEntries.filter((entry) => {
      const haystack = this.normalize(`${entry.label} ${entry.group} ${entry.keywords}`);
      return words.every((w) => haystack.includes(w));
    });
  }

  onSearchKeydown(event: KeyboardEvent, input: HTMLInputElement) {
    const total = this.searchResults.length;
    if (event.key === 'ArrowDown' && total) {
      event.preventDefault();
      this.searchIndex = (this.searchIndex + 1) % total;
    } else if (event.key === 'ArrowUp' && total) {
      event.preventDefault();
      this.searchIndex = (this.searchIndex - 1 + total) % total;
    } else if (event.key === 'Enter' && total) {
      event.preventDefault();
      this.runSearchEntry(this.searchResults[this.searchIndex], input);
    } else if (event.key === 'Escape') {
      this.onSearchInput('');
      input.blur();
    }
  }

  runSearchEntry(entry: SidebarSearchEntry, input: HTMLInputElement) {
    this.onSearchInput('');
    input.value = '';
    input.blur();
    entry.run();
  }
}
