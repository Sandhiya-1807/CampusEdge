# CampusEdge: College Placement Portal

Step 2 of the rebuild: the single `index.html` split into separate files.
Nothing changed in how the site works yet. It still saves data in the browser (localStorage). The database comes next.

## Folder map
| File | What it is |
|---|---|
| `index.html` | The structure: every page's content, nav and footer. No styles or logic inside. |
| `css/` | How it looks, one file per section of the site. `responsive.css` must load last. |
| `js/data.js` | Hard-coded sample data (jobs, FAQs, statuses, employer accounts) |
| `js/navigation.js` | `showPage()` switches between pages; mobile menu |
| `js/jobs.js` | Opportunities page: search, filters, job cards |
| `js/apply.js` | Application form: validation and saving |
| `js/tracker.js` | My Applications page and printing |
| `js/forum.js` | Forum questions |
| `js/notifications.js` | Bell icon and panel |
| `js/employer.js` | Employer login, dashboard, posting jobs, changing statuses |
| `js/main.js` | Runs once when the page loads |

Features:

Job Opportunities: Browse available internships and job opportunities.

Search and Filters: Find relevant opportunities using search and filtering options.

Application Form: Submit applications through the portal.

Application Tracker: View and track application statuses.

Discussion Forum: Post questions and interact with other students.

Notifications: Receive updates through the notification panel.

Employer Dashboard: Employers can log in, post job opportunities, and manage applications.

Technologies Used:

HTML5 – Structures the web pages.

CSS3 – Provides styling, layouts, and responsive design.

JavaScript – Handles page navigation, form validation, filtering, and interactive features.

LocalStorage – Stores application and other demo data in the browser.

Current Project Status:

Frontend structure separated into HTML, CSS, and JavaScript files.

Interactive features use JavaScript.

Data is currently stored using browser LocalStorage.

Database integration and backend development are planned for a future stage.

Future Improvements:

Integrate a database for persistent data storage.

Develop backend APIs.

Implement secure user authentication.

Improve application management for students and employers.

## Rules of this stage
- The scripts are plain (not modules) and share one global space, so the `onclick="..."` buttons in index.html can find the functions. Order in index.html matters: `data.js` first, `main.js` last.
- Run with a local server (VS Code Live Server, or `npx serve`), not by double-clicking.

## Known messy bits (to clean up in later steps)
- Footer styles live in `home.css` but are used on every page.
- Back-button and search-bar styles live in `notifications.css`.
- `employerAccounts` in `data.js` holds passwords in plain text. This is only for the demo and goes away when real login arrives.
- `.file-upload` CSS and `showFileName()` are unused leftovers.


