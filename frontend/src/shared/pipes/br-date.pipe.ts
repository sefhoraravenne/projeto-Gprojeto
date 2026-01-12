import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'brDate',
  standalone: true,
})
export class BrDatePipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string | null {
    if (!value) {
      return null;
    }
    try {
      const date = typeof value === 'string' ? new Date(value) : value;
      
      if (isNaN(date.getTime())) {
        console.error('BrDatePipe: Invalid date value', value);
        return value.toString();
      }

      // Formatar para dd/MM/yyyy usando timezone de São Paulo
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'America/Sao_Paulo',
      };
      
      const formatted = new Intl.DateTimeFormat('pt-BR', options).format(date);
      return formatted;
    } catch (error) {
      console.error('BrDatePipe: Erro ao formatar data', value, error);
      return value.toString();
    }
  }
}
