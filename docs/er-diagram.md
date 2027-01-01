# ER diagram

```mermaid
erDiagram
  USER ||--o{ SESSION : "has"
  USER ||--o{ COURSE : "is assigned"
  COURSE ||--o{ COURSE_OUTCOME : "has"
  COURSE ||--o{ MODULE : "has"
  MODULE ||--o{ LEARNING_OUTCOME : "has"
  COURSE ||--o{ SELF_LEARNING : "has"
  COURSE ||--o{ BOOK : "lists"
  COURSE ||--o{ ONLINE_RESOURCE : "lists"

  USER {
    id userId PK
    string name
    string email UK
    string passwordHash
    string role "hod or teacher"
  }
  SESSION {
    id sessionId PK
    id userId FK
    string tokenHash UK
    date expiresAt
  }
  COURSE {
    id courseId PK
    id assignedTo FK
    string templateType
    string academicYear
    string code
    string title
    string category
    string semester
    string prerequisite
    string knowledge
    string skills
    string attitude
    string pedagogies
    object scheme
    string status
    string comment
    boolean includeInPrint
    int printOrder
    int version
    boolean assigned
    object data
  }
  COURSE_OUTCOME {
    string text
    string bloom
    list poPsoMapping
  }
  MODULE {
    string title
    string co "typed, such as CO1"
    int hours
    int lectures
    int marks
    int u
    int ap
    int an
  }
  LEARNING_OUTCOME {
    string text
    string topics
  }
  SELF_LEARNING {
    string text
    int hours
    string co "typed, such as CO1"
  }
  BOOK {
    string title
    string authors
    string publisher
  }
  ONLINE_RESOURCE {
    string name
    string description
  }
```

## Notes
- USER, SESSION and COURSE exist. The form, including the parts in the other
  boxes, is stored in the COURSE `data` field. code, title and academicYear are
  copied out of it. comment, includeInPrint and printOrder are still planned.
- A teacher sees a course only after `assigned` is true.
- In MongoDB, USER, SESSION and COURSE are separate collections. The other
  boxes are stored inside their COURSE document.
- A teacher can have many courses. Each course has one assigned person, who can
  be the HOD.
- There is only one HOD.
- CO numbers in MODULE and SELF_LEARNING are typed text, not links to
  COURSE_OUTCOME.
