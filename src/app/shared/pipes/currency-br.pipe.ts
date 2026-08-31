import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyBr',
  standalone: true,
})
export class CurrencyBrPipe implements PipeTransform {
  transform(value: number | null | undefined, digits = '1.2-2'): string {
    const safeValue = Number(value ?? 0);

    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: Number(digits.split('-')[1] ?? 2),
      maximumFractionDigits: Number(digits.split('-')[1] ?? 2),
    }).format(safeValue);
  }
}
