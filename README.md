# Library Management System

A static front-end Library Management System built with HTML, CSS, and JavaScript.  
It demonstrates core library workflows like login, maintenance, transactions, reports, and fine calculation.

## Features

- Role-based entry screens (`Admin Login`, `User Login`)
- Maintenance module:
- Add/Update Membership
- Add/Update Book or Movie
- User Management
- Transactions module:
- Search available books
- Issue book with date validation (max 15-day return period)
- Return book flow with fine payment check
- Reports module:
- Master lists (Books, Movies, Memberships)
- Active Issues
- Overdue Returns
- Issue Requests
- Basic client-side validation across forms
- Shared UI styling with a single `style.css`

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage` (used for return date and fine flow)

## Project Structure

- `index.html`: Entry page
- `admin_login.html`, `user_login.html`: Login pages
- `admin_home.html`, `user_home.html`: Role home pages
- `maintenance.html`: Maintenance menu
- `transactions.html`: Transactions menu
- `reports.html`: Reports menu
- `add_book.html`, `update_book.html`: Book/movie maintenance
- `add_membership.html`, `update_membership.html`: Membership maintenance
- `user_management.html`: User management form
- `book_available.html`, `search_results.html`: Book search flow
- `book_issue.html`, `return_book.html`, `pay_fine.html`: Issue/return/fine flow
- `master_books.html`, `master_movies.html`, `master_memberships.html`: Master reports
- `active_issues.html`, `overdue_returns.html`, `issue_requests.html`: Operational reports
- `confirmation.html`, `ancel.html`, `logout.html`: Utility/flow pages
- `chart.html`: Flow chart summary page
- `style.css`: Shared styling
- `script.js`: Shared login validation and redirect logic

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern browser.

Optional (recommended) local server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

## Workflow Summary

1. `index.html` -> choose Admin/User login.
2. Login validates non-empty username/password.
3. Navigate to modules (Maintenance, Transactions, Reports).
4. Submit actions -> redirect to `confirmation.html`.

## Notes / Limitations

- This is a front-end prototype; there is no backend or database.
- Authentication is UI-level only (no real credential verification).
- Most records shown in report pages are static sample data.
- State is limited to browser `localStorage` for selected transaction values.

## Future Improvements

- Add backend APIs and persistent database storage.
- Implement secure authentication and role-based access control.
- Replace static tables with dynamic data rendering.
- Add tests and form validation hardening.

