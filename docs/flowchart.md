# Main flow

```mermaid
flowchart TD
  A([HOD logs in with given credentials]) --> B[HOD enters teacher name and email]
  B --> C[HOD adds subject, template and some details,<br/>and assigns it to a teacher or herself]
  C --> D[HOD clicks Send email]
  D --> E([Teacher logs in])
  E --> F[Teacher sees assigned tasks]
  F --> G[Teacher opens a task and fills it]
  G --> H[Teacher submits]
  H --> I[HOD reviews, and may edit]
  I --> J{Changes needed from teacher?}
  J -- Yes --> K[HOD writes in the course comment box<br/>and sends email]
  K --> L[Teacher reads comments and corrects]
  L --> H
  J -- No --> M[HOD marks Approved]
  M --> N{Undo approval?}
  N -- Yes, back to Submitted --> I
  N -- No --> O{More courses pending?}
  O -- Yes --> I
  O -- No --> P[HOD chooses which approved courses<br/>to include and arranges their order]
  P --> Q([HOD previews and prints curriculum PDF])
```

## Notes
- The HOD can add more subjects to an existing teacher at any time.
- The HOD can edit any course at any time, in any status.
- The HOD can assign a course to herself and fill it like a teacher.
- Courses cannot be removed or reassigned. A course can be left out of the print.
- Each course has one comment box.
- If a password is forgotten, the HOD resets it and sends the new one.
- Changing a password is optional for both HOD and teacher.

# Teacher flow

```mermaid
flowchart TD
  A([Teacher opens login page]) --> B{Correct email and password?}
  B -- No --> C{Forgot password?}
  C -- No --> A
  C -- Yes --> D[Ask HOD to reset it]
  D --> A
  B -- Yes --> E[Dashboard shows assigned tasks]
  E --> F[Open a task]
  F --> G[Fill details and save]
  G --> H{Finished?}
  H -- No --> E
  H -- Yes --> I[Submit]
  I --> J{HOD asks for changes?}
  J -- Yes --> K[Read HOD comments]
  K --> G
  J -- No --> L([Course approved])
```

Changing the password is optional, from the dashboard.
