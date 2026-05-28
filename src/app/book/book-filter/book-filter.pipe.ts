import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../book';

@Pipe({
  name: 'bookFilter'
})
export class BookFilterPipe implements PipeTransform {
  transform(books: Book[] | null, searchTerm: string): Book[] {
    if (!books) return [];
    if (!searchTerm) return books;

    const term = searchTerm.toLowerCase();
    return books.filter(
      book =>
        book.title.toLowerCase().includes(term) ||
        book.abstract.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term)
    );
  }
}
