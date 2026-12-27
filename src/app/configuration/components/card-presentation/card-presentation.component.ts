import { Component } from '@angular/core';
import { faGithub, faLinkedin, faTelegram } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

/** Author profile. Content mirrors the professional portal https://bbg.pe */
@Component({
  selector: 'app-card-presentation',
  templateUrl: './card-presentation.component.html',
  styleUrls: ['./card-presentation.component.scss']
})
export class CardPresentationComponent {
  faArrowUpRightFromSquare = faArrowUpRightFromSquare;

  readonly portalUrl = 'https://bbg.pe';

  readonly socialLinks = [
    { label: 'LinkedIn', icon: faLinkedin, url: 'https://www.linkedin.com/in/luis-antonio-calvo-quispe-57a33b229/' },
    { label: 'GitHub', icon: faGithub, url: 'https://github.com/luis122448' },
    { label: 'Telegram', icon: faTelegram, url: 'https://t.me/luis122448' },
  ];

  readonly skills = ['CI/CD', 'Kubernetes', 'Infrastructure as Code', 'Cloud Security', 'Observability'];

  readonly stack = ['Kubernetes', 'Docker', 'AWS', 'Jenkins', 'Linux', 'Git', 'Python', 'Java', 'Oracle', 'PostgreSQL'];
}
