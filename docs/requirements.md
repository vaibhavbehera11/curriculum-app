# Curriculum Documentation System: Requirements

## Problem
The HOD has to send the curriculum document to each teacher individually.
Teachers often make mistakes, especially in totals. The HOD has to check every
document, explain what is wrong and send it again. There are many courses, and
at the end she has to combine all of them into one document by hand. This takes
a lot of time and mental effort.

## Users
- **HOD:** manages teachers and courses, reviews work, produces the final document.
- **Teacher:** fills in the courses assigned to them.

## Objectives
1. Let every teacher fill their course online in the college format.
2. Let the HOD see which courses are pending, submitted or approved.
3. Produce one combined PDF of all approved courses.
4. Reduce formatting and calculation mistakes.

## Functional requirements

### Must have
**HOD**
- FR1. Log in with email and password, and change the password.
- FR2. Add teachers and reset their passwords.
- FR3. Create a course, pre-fill any field and assign it to a teacher or to herself.
- FR4. View submissions, then approve or request changes, using one comment box
  per course.
- FR5. See the status of every course on a dashboard.
- FR6. Choose which approved courses to include, arrange their order, then preview
  and download them as one PDF.
- FR6a. Edit any course, in any status.
- FR6b. Undo an approval. The course goes back to Submitted.
- FR6c. Send a prepared email to a teacher about new courses or changes.
- FR6d. Fill and submit her own courses, like a teacher.

**Teacher**
- FR7. Log in and see only their own courses (one teacher can have many).
- FR8. Fill the course form and add or remove rows (COs, modules, books).
- FR9. Save a draft and continue later.
- FR10. Submit, read comments, correct and resubmit.

**System**
- FR11. Calculate totals and averages, and warn about mismatches.
- FR12. CO numbers in modules and self-learning activities are typed by hand.
  They do not change when a CO is removed, so the HOD checks them during review.
- FR13. Offer fixed templates: theory first, then lab, project and audit.

### Later
- Word export, emails sent by the system, deadlines, version history.

## Rules
- There is no public sign-up.
- HOD pre-filled fields can be changed by the teacher.
- The HOD can edit any course at any time.
- Courses cannot be removed or reassigned. The HOD can leave a course out of the
  combined PDF.
- If two people save the same course, the second save shows an error and does not
  overwrite the first.
- A teacher cannot edit a submitted or approved course unless changes are requested.
- Statuses: Draft → Submitted → Approved, or
  Submitted → Changes Requested → Resubmitted → Approved.
  Undo approval: Approved → Submitted.

## Non-functional requirements
- About 30 teachers.
- The server checks every permission; passwords are stored hashed.
- A failed save shows an error and never overwrites good data.
- The PDF follows the college layout on A4.
- Data is backed up regularly.

## Out of scope
- A template builder inside the website.
- Two people editing the same course live.
- Removing or reassigning courses.
