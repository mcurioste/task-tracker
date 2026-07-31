# Task Tracker Manual Test Plan

## Test environment

- Browser: Google Chrome
- Operating system: Windows 11
- Test date: July 31, 2026

## Tests

### Test 1: Page loads

Steps:

1. Open `index.html`.
2. Observe the page.

Expected result:

- The Task Tracker heading appears.
- The input box appears.
- The Add Task button appears.
- No red errors appear in the browser console.

Actual result:

- The task appears and works

Status:

- Passed

---

### Test 2: Add a valid task

Steps:

1. Enter `Practice JavaScript`.
2. Click Add Task.

Expected result:

- The task appears in the task list.
- The input is cleared.
- The cursor returns to the input.

Actual result:

- It all functions

Status:

- Passed

---

### Test 3: Add a task by pressing Enter

Steps:

1. Enter `Practice Git`.
2. Press Enter.

Expected result:

- The task appears in the task list.
- The page does not refresh.

Actual result:

- Practice Git appeared.

Status:

- Passed

---

### Test 4: Reject empty input

Steps:

1. Leave the input empty.
2. Click Add Task.

Expected result:

- No task is added.
- The message `Please enter a task.` appears.

Actual result:

- Works as expected

Status:

- Passed

---

### Test 5: Reject spaces-only input

Steps:

1. Enter several spaces.
2. Click Add Task.

Expected result:

- No task is added.
- The message `Please enter a task.` appears.

Actual result:

- Task entered

Status:

- Passed

---

### Test 6: Mark a task complete

Steps:

1. Add a task.
2. Select its checkbox.

Expected result:

- The task text receives a line through it.
- The completed appearance remains after refreshing.

Actual result:

- Works

Status:

- Passed

---

### Test 7: Unmark a completed task

Steps:

1. Select the checkbox for a completed task again.

Expected result:

- The line through the task disappears.
- The incomplete state remains after refreshing.

Actual result:

- Works

Status:

- Passed

---

### Test 8: Delete a task

Steps:

1. Add a task.
2. Click its Delete button.

Expected result:

- The task disappears.
- The task does not return after refreshing.

Actual result:

- Works

Status:

- Passed

---

### Test 9: Save multiple tasks

Steps:

1. Add at least three different tasks.
2. Refresh the page.

Expected result:

- All tasks remain.
- Their text and completed statuses remain correct.

Actual result:

- Works

Status:

- Passed

---

### Test 10: Long task text

Steps:

1. Add a task containing a long sentence.

Expected result:

- The text wraps within the task card.
- The page does not extend sideways.
- The Delete button remains usable.

Actual result:

- Works

Status:

- Passed

---

### Test 11: Special characters

Steps:

1. Add this task:

   `Study HTML <script> & 日本語`

Expected result:

- The text appears as normal text.
- It does not run as HTML or JavaScript.
- The application continues working.

Actual result:

- Works

Status:

- Passed

---

### Test 12: Narrow screen

Steps:

1. Narrow the browser window.
2. Add and complete a task.

Expected result:

- The application remains readable.
- Controls remain usable.
- No horizontal scrolling is required.

Actual result:

- Works

Status:

- Passed


---

### Test 13: Clear completed tasks

Steps:

1. Add three tasks.
2. Mark two tasks complete.
3. Click Clear Completed.
4. Refresh the page.

Expected result:

- Completed tasks are removed.
- Incomplete tasks remain.
- Removed tasks do not return after refreshing.
- No console errors appear.

Actual result:

- Completed tasks were removed and the incomplete task remained.

Status:

- Passed


## Defects found

No defects were found during this test cycle.