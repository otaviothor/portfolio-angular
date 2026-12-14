import { Pipe, PipeTransform } from '@angular/core';
import { formatDistanceToNowStrict } from 'date-fns';
import { ptBR, enUS } from 'date-fns/locale';

@Pipe({
  name: 'distanceToNow',
  standalone: true,
})
export class DistanceToNowPipe implements PipeTransform {
  transform(value: string | Date, language: 'pt' | 'en' | null | undefined = 'pt'): string {
    const date = typeof value === 'string' ? new Date(value) : value;
    const lang = language === 'pt' || language === 'en' ? language : 'pt';
    return formatDistanceToNowStrict(date, {
      addSuffix: true,
      locale: lang === 'pt' ? ptBR : enUS,
    });
  }
}
