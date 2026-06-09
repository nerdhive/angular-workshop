import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../book';

@Pipe({
  name: 'bookFilter'
})
export class BookFilterPipe implements PipeTransform {
  transform(books: Book[] | null, searchTerm: string): Book[] {
    if (!books) {
      return [];
    }

    const lowerSearchTerm = searchTerm.toLowerCase();
    return books.filter(
      book =>
        book.title.toLowerCase().includes(lowerSearchTerm) ||
        book.author.toLowerCase().includes(lowerSearchTerm) ||
        book.abstract.toLowerCase().includes(lowerSearchTerm)
    );
  }
}
