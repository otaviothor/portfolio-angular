import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_LINKS } from '../lib/constants';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <nav class="navigation" aria-label="Main navigation">
        <a
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          class="navigation-link"
        >
          {{ SITE_LINKS.headerLabels[language.language()].home }}
        </a>
        <a
          [href]="SITE_LINKS.cv[language.language()]"
          target="_blank"
          rel="noopener noreferrer"
          class="navigation-link"
        >
          {{ SITE_LINKS.headerLabels[language.language()].cv }}
        </a>
        <button type="button" class="navigation-link language-toggle" (click)="language.toggleLanguage()">
          {{ language.language() === 'pt' ? 'en' : 'pt' }}
        </button>
      </nav>
    </header>
  `,
  styles: `
    .site-header {
      padding: 1.5rem 1rem 0;
    }

    .navigation {
      display: flex;
      justify-content: center;
      gap: 1rem;
      align-items: center;
    }

    .navigation-link {
      color: #171717;
      font: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
    }

    .navigation-link:hover,
    .navigation-link.active {
      text-decoration: underline;
    }

    .language-toggle {
      border: 0;
      padding: 0;
      background: transparent;
    }
  `,
})
export class SiteHeaderComponent {
  readonly SITE_LINKS = SITE_LINKS;
  readonly language = inject(LanguageService);
}
