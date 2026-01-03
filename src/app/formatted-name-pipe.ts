import { Pipe, PipeTransform } from '@angular/core';
import { getFormatterString } from '../common';

@Pipe({
  name: 'formattedName'
})
export class FormattedNamePipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): unknown {
    return getFormatterString(value);
  }

}
