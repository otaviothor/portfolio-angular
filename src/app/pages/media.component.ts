import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (year === '2026') {
      <article class="media-content">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum omnis facilis, animi reiciendis aperiam fuga
        voluptatum sint enim aliquid. Repellendus repellat earum commodi animi debitis culpa. Recusandae quia officia
        similique.
      </article>
    } @else {
      <section class="not-found">
        <h1>404</h1>
        <p>{{ language.language() === 'pt' ? 'Página não encontrada' : 'Page not found' }}</p>
        <a routerLink="/">{{ language.language() === 'pt' ? 'Voltar ao início' : 'Back to home' }}</a>
      </section>
    }
  `,
  styles: `
    .media-content {
      margin: 3.5rem 0;
      color: #262626;
      font-size: 1rem;
      line-height: 1.6;
    }

    .not-found {
      margin: 3.5rem 0;
      text-align: center;
    }

    .not-found h1 {
      font-size: 2.25rem;
    }

    .not-found p,
    .not-found a {
      margin-top: 1rem;
    }

    .not-found a {
      display: inline-block;
      color: inherit;
      text-decoration: underline;
    }
  `,
})
export class MediaComponent {
  readonly year = inject(ActivatedRoute).snapshot.paramMap.get('year');
  readonly language = inject(LanguageService);

  constructor() {
    inject(Title).setTitle(`${this.year} // otávio`);
  }
}
