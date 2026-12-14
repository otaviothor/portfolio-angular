import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

export type Language = 'pt' | 'en';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly storageKey = 'language';
  private readonly currentLanguage = signal<Language>(this.getStoredLanguage());
  readonly language = this.currentLanguage.asReadonly();

  private getStoredLanguage(): Language {
    if (typeof window === 'undefined') {
      return 'pt';
    }
    const stored = localStorage.getItem(this.storageKey);
    return stored === 'en' || stored === 'pt' ? stored : 'pt';
  }

  setLanguage(language: Language): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, language);
    }
    this.currentLanguage.set(language);
  }

  toggleLanguage(): void {
    this.setLanguage(this.currentLanguage() === 'pt' ? 'en' : 'pt');
  }
}
