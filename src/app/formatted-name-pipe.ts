import { Pipe, PipeTransform } from '@angular/core';
import { getFormatterString } from '../common';

@Pipe({
  name: 'formattedName',
  pure: true // but we should neved use pure : false
})
export class FormattedNamePipe implements PipeTransform {

  transform(value: string, count: number): unknown {
    console.log("re-calculated")
    return getFormatterString(value).substring(0, count);
  }

}
