# Task Tracker

A small task-tracking application built with HTML, CSS, and JavaScript.

This project was created to practice the complete software development process, including planning, coding, testing, Git, GitHub, and deployment.

## Live website

The deployed application is available at:

https://mcurioste.github.io/task-tracker/

## Features

- Add a task
- Mark a task complete
- Delete a task
- Save tasks in the browser
- Restore saved tasks after refreshing the page

## Technologies

- HTML
- CSS
- JavaScript
- Browser localStorage
- Git
- GitHub

## Run the project locally

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.

No installation or server is required.

## Project files

- `index.html` contains the page structure.
- `styles.css` contains the visual styling.
- `script.js` contains the application logic.
- `TESTING.md` contains the manual test plan.

## Data storage

Tasks are stored using the browser's `localStorage`.

This means tasks are saved only in the browser and device where they were created. The application does not use a database or user accounts.

## Testing

Manual testing was performed for:

- Adding tasks
- Rejecting empty tasks
- Completing tasks
- Deleting tasks
- Saving tasks after refreshing
- Long text
- Special characters
- Narrow browser windows

See `TESTING.md` for the complete test plan.

## Future improvements

Possible future improvements include:

- Edit an existing task
- Clear all completed tasks
- Add due dates
- Add task categories
- Use a backend database
- Add user accounts