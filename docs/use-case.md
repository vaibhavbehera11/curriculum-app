# Use case diagram

```mermaid
flowchart LR
  HOD["👤 HOD"]
  T["👤 Teacher"]

  subgraph S[Curriculum Documentation System]
    L([Log in])
    P([Change password])
    U1([Add teachers and reset passwords])
    U2([Create and assign courses])
    U3([Prepare emails to teachers])
    U4([Review and comment])
    U5([Approve or undo approval])
    U6([View course status])
    U7([Choose, arrange and download combined PDF])
    U8([Edit any course])
    T1([View assigned courses])
    T2([Fill course and save draft])
    T3([Submit or resubmit])
    T4([Read comments])
  end

  HOD --- L & P
  HOD --- U1 & U2 & U3 & U4 & U5 & U6 & U7 & U8
  HOD --- T1 & T2 & T3
  L & P --- T
  T1 & T2 & T3 & T4 --- T
```
