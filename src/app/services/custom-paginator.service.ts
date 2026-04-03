import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';

@Injectable()
export class CustomPaginatorService extends MatPaginatorIntl {
  override nextPageLabel = 'Далее';
  override previousPageLabel = 'Назад';
  override firstPageLabel = 'Первая';
  override lastPageLabel = 'Первая';

  override getRangeLabel = (page: number, pageSize: number, length: number): string => {
    if (length === 0 || pageSize === 0) {
      return `0 из ${length}`;
    }
    const startIndex = page * pageSize;
    const endIndex = Math.min(length, (page + 1) * pageSize);
    return `${startIndex + 1}–${endIndex} из ${length}`;
  };
}
