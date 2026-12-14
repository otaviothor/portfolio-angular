import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <h1>404</h1>
      <p>{{ language.language() === 'pt' ? 'Página não encontrada' : 'Page not found' }}</p>
      <a routerLink="/">{{ language.language() === 'pt' ? 'Voltar ao início' : 'Back to home' }}</a>
    </section>
  `,
  styles: `
    .not-found {
      margin: 3.5rem 0;
      text-align: center;
    }

    h1 {
      font-size: 2.25rem;
    }

    p,
    a {
      margin-top: 1rem;
    }

    a {
      display: inline-block;
      color: inherit;
      text-decoration: underline;
    }
  `,
})
export class NotFoundComponent {
  readonly language = inject(LanguageService);

  constructor() {
    inject(Title).setTitle('Página não encontrada');
  }
}
