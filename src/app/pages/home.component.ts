import { Component, OnInit, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { DistanceToNowPipe } from '../pipes/distance-to-now.pipe';
import { PeriodInYearsPipe } from '../pipes/period-in-years.pipe';
import { LanguageService } from '../services/language.service';
import { RepositoryService } from '../services/repository.service';
import { IRepository } from '../interfaces/repository.interface';
import { SITE_LINKS } from '../lib/constants';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DistanceToNowPipe, PeriodInYearsPipe, RouterLink],
  template: `
    <div class="home-content">
      <section class="intro">
        <h1>Otávio Silva</h1>
        @if (language.language() === 'pt') {
          <p class="bio">
            {{ birthday | periodInYears }} anos, natural de Suzano, SP. Trabalhando como Analista de Sistemas
            Sênior com Angular na
            <a [href]="SITE_LINKS.work" target="_blank" rel="noopener noreferrer">Omni Financeira</a>.
            <br /><br />
            Entusiasta de JavaScript, Angular 2+ e React, também gosto da parte de back-end com Node.js e Java
            com o framework Spring.
          </p>
        } @else {
          <p class="bio">
            {{ birthday | periodInYears }} years old, from São Paulo, Brazil. Working as Senior Systems Analyst
            with Angular at
            <a [href]="SITE_LINKS.work" target="_blank" rel="noopener noreferrer">Omni Financeira</a>.
            <br /><br />
            Enthusiast of JavaScript, Angular 2+ and React, I also like to program back-end with Node.js and Java
            with the Spring framework.
          </p>
        }

        <div class="social-links" aria-label="Social links">
          @for (social of SITE_LINKS.socialLinks; track social.title) {
            <a [href]="social.href" [title]="social.title" target="_blank" rel="noopener noreferrer">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                [style.--hover-color]="social.color"
              >
                @switch (social.icon) {
                  @case ('mail') {
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  }
                  @case ('linkedin') {
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  }
                  @case ('github') {
                    <path
                      d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                    />
                  }
                }
              </svg>
            </a>
          }
          <a
            [href]="SITE_LINKS.cv[language.language()]"
            title="CV"
            target="_blank"
            rel="noopener noreferrer"
            class="cv-link"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M8 13h8M8 17h8" />
            </svg>
          </a>
        </div>
      </section>

      <section class="content-section">
        <h2>{{ language.language() === 'pt' ? 'mídia' : 'media' }}</h2>
        <a class="year-link" routerLink="/media/2026">2026</a>
      </section>

      <section class="content-section projects">
        <h2>{{ language.language() === 'pt' ? 'projetos' : 'projects' }}</h2>
        @if (loading()) {
          <div class="loading-spinner" role="status" aria-label="Loading repositories"></div>
        } @else if (error()) {
          <p class="status-message">
            {{ language.language() === 'pt' ? 'Não foi possível carregar os repositórios.' : 'Unable to load repositories.' }}
          </p>
        } @else if (repositories().length) {
          <div class="repository-list">
            @for (repo of repositories(); track repo.id) {
              <a class="repository" [href]="repo.html_url" target="_blank" rel="noopener noreferrer">
                <div class="repository-heading">
                  <span class="repository-name">{{ repo.name }}</span>
                  <span class="repository-meta">
                    @if (repo.language) {
                      {{ repo.language }} •
                    }
                    {{ repo.created_at | distanceToNow: language.language() }}
                  </span>
                </div>
                <p class="repository-description">{{ repo.description }}</p>
              </a>
            }
          </div>
        } @else {
          <p class="status-message">No repos created yet :/</p>
        }
      </section>
    </div>
  `,
  styles: `
    .home-content {
      display: flex;
      flex-direction: column;
      gap: 3rem;
      margin: 3.5rem 0;
    }

    .intro {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    h1,
    h2 {
      color: #171717;
      font-weight: 700;
    }

    h1 {
      font-size: 1.875rem;
      line-height: 1.25;
    }

    h2 {
      font-size: 1.5rem;
      line-height: 1.35;
      text-transform: lowercase;
    }

    .bio {
      margin-left: 0.5rem;
      color: #262626;
      font-size: 1.125rem;
      line-height: 1.55;
    }

    .bio a {
      color: inherit;
      font-style: italic;
      text-decoration: underline;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: auto;
    }

    .social-links a {
      display: inline-flex;
      color: #404040;
    }

    .social-links svg {
      width: 24px;
      height: 24px;
      transition: color 0.2s ease-in-out;
    }

    .social-links a:hover svg {
      color: var(--hover-color, #37352f);
    }

    .cv-link:hover svg {
      color: #37352f;
    }

    .content-section {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .year-link {
      margin-left: 0.5rem;
      color: #262626;
      font-size: 1.125rem;
      text-decoration: underline;
    }

    .repository-list {
      display: flex;
      flex-direction: column;
    }

    .repository {
      margin: 0 0 0.5rem 0.5rem;
      color: inherit;
      text-decoration: none;
    }

    .repository-heading {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .repository-name {
      color: #171717;
      font-size: 1.125rem;
      font-weight: 700;
    }

    .repository-meta {
      color: #404040;
      font-size: 0.875rem;
      font-weight: 300;
    }

    .repository-description,
    .status-message {
      color: #262626;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .loading-spinner {
      width: 2rem;
      height: 2rem;
      border: 2px solid #404040;
      border-top-color: transparent;
      border-radius: 9999px;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class HomeComponent implements OnInit {
  readonly SITE_LINKS = SITE_LINKS;
  readonly birthday = new Date(2002, 2, 26);
  readonly language = inject(LanguageService);
  readonly repositories = signal<IRepository[]>([]);
  readonly loading = signal(false);
  readonly error = signal(false);

  private readonly repositoryService = inject(RepositoryService);
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Otávio Silva');
  }

  ngOnInit(): void {
    this.loading.set(true);
    this.repositoryService.getRepositories().subscribe({
      next: (repositories) => {
        this.repositories.set(repositories);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        console.error('Unable to load GitHub repositories', error);
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
