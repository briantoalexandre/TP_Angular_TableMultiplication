import { Component, input, computed, searchQuery } from '@angular/core';

@Component({
  selector: 'app-table-multiplication',
  imports: [],
  templateUrl: './table-multiplication.html',
  styleUrl: './table-multiplication.css',
})
export class TableMultiplication {

  searchQuery = input<string>('');
  n = computed(() => {
    const query = this.searchQuery().toLocaleLowerCase();
    return 
  });
  readonly n2: number = 5;
  iter10 = this.makeRangeIterator(0, this.n2);
  tableau = Array.from({ length: this.n2 }, (_, i) => i + 1);
  

  *makeRangeIterator(start = 0, end = Infinity, step = 1)  {
      for (let i = start; i < end; i += step) {
        yield i;
    }
  }

}
