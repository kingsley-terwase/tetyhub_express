# Books (publishing + reading) — mock-backed

The book system is fully wired in the UI and runs on a **mock API layer** until the real endpoints exist
(the Postman collection has no book endpoints). Data lives in the browser: metadata in `localStorage`
(`th_books_v1`, `th_library_v1`), uploaded PDFs in IndexedDB (`th_books_files`).

## Where things are
| Piece | Path |
|---|---|
| Mock API (swap this file for the real API) | `src/services/api/books.js` (`booksApi`, `libraryApi`) |
| Storage, seed data, PDF/cover helpers | `src/services/books/*` |
| React Query hooks | `src/Hooks/books.js` |
| Shared UI (cover, card, price, skeleton) | `src/components/books`, `src/components/skeletons/BookCardSkeleton.jsx` |
| Public: shop, details, reader, library | `src/pages/public/{BooksPage,BookDetailPage,BookReaderPage,LibraryPage}` |
| Seller: list, publish/edit form | `src/pages/dashboard/SellerDashboard/{BooksPage,BookFormPage}` |

## Routes
`/books` · `/books/:slug-id` · `/books/:slug-id/read` · `/library` ·
`/dashboard/seller/books` · `/dashboard/seller/books/new` · `/dashboard/seller/books/:id/edit`

## Connecting the real API
Keep the method names and return shapes in `booksApi` / `libraryApi`, and replace the bodies with `call` /
`fetchResult` (see `engagement.js`). `create`/`update` receive a `File` (`file`) and a downscaled cover data URL
(`coverUrl`); send them as multipart. `fileUrl(id)` must resolve to a URL the reader's `<iframe>` can display.
"Buy" currently adds to the library without charging; hook it to the checkout/Paystack flow.
