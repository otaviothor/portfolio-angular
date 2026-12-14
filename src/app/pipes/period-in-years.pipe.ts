import { Pipe, PipeTransform } from '@angular/core';
import { differenceInYears } from 'date-fns';

@Pipe({
  name: 'periodInYears',
  standalone: true,
})
export class PeriodInYearsPipe implements PipeTransform {
  transform(initialDate: Date | string, finalDate?: Date | string): number {
    const start = typeof initialDate === 'string' ? new Date(initialDate) : initialDate;
    const end = finalDate
      ? typeof finalDate === 'string'
        ? new Date(finalDate)
        : finalDate
      : new Date();
    return differenceInYears(end, start);
  }
}
