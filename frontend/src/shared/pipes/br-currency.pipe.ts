import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'brCurrency',
  standalone: true,
})
export class BrCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string | null {
    if (value === null || value === undefined || isNaN(value)) {
      return null;
    }
    try {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    } catch (error) {
      console.error('BrCurrencyPipe: Erro ao formatar valor', value, error);
      return `R$ ${value.toFixed(2).replace('.', ',')}`;
    }
  }
}
