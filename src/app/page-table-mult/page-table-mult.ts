import { Component, signal } from '@angular/core';
import { TableMultiplication } from '../component/table-multiplication/table-multiplication';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-page-table-mult',
  imports: [TableMultiplication, FormsModule],
  templateUrl: './page-table-mult.html',
  styleUrl: './page-table-mult.css',
})
export class PageTableMult {
  protected readonly n = signal<number>(2);
}
