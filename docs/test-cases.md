# Curriculum Documentation System: Test cases

## Current features

| # | Test | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| 1 | Correct login | Log in as HOD, then as a teacher | Correct screen for each role | | |
| 2 | Wrong password | Enter a wrong password | "Wrong email or password." | | |
| 3 | Repeated wrong tries (run last) | Enter a wrong password 10 times, then try again | Blocked for 15 minutes | | |
| 4 | Teacher blocked from HOD data | Log in as teacher, open `/api/teachers` | Refused | | |
| 5 | Duplicate email | Add a teacher with an email already used | Refused, no duplicate | | |
| 6 | Password reset | Reset a logged-in teacher's password, then refresh the teacher's page | Teacher is logged out; only the new password works | | |
| 7 | Server stopped | Stop the server, then try to log in | "Cannot reach the server" message | | |
| 8 | Draft is kept | Type in the course form and refresh | Text is still there | | |
| 9 | Hours mismatch | Make section J and L hours differ | A warning appears | | |
| 10 | Long content | Add many rows and very long text, then export the PDF | Pages break cleanly, borders closed, no text lost | | |
| 11 | Remove a CO | Remove CO2 when a later CO exists | Later COs renumber and keep their PO/PSO values; typed CO boxes do not change and are corrected by hand | | |

## Planned features
Run each one after the feature is built.

| # | Test | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| 12 | Another teacher's course | Teacher A opens Teacher B's course by its address | Refused by the server | | |
| 13 | Locked course | Teacher edits a submitted or approved course | Not allowed | | |
| 14 | Request changes | HOD comments and requests changes; teacher corrects and resubmits | Comment is visible; status becomes Resubmitted | | |
| 15 | Undo approval | HOD undoes an approval | Status returns to Submitted; course cannot be printed | | |
| 16 | Two saves at once | HOD and teacher save the same course from two windows | Second save shows an error; nothing is overwritten | | |
| 17 | Failed save | Stop the server, then save | Error shown; typed text is not lost | | |
| 18 | Combined PDF | Choose some approved courses and set their order | Only those, in that order, each on a new page | | |
