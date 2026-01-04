# Product Requirements Document: Trace Resolution Workflow for Langfuse

## Problem Statement & Approach

GenAI engineering teams using Langfuse face a critical efficiency bottleneck: when investigating user sessions with poor outcomes, team members waste significant time examining irrelevant parts of traces instead of focusing on the root cause. This occurs because traces can be complex, multi-step workflows where the failure point isn't immediately obvious. The problem isn't detection (customers already score sessions) or assignment (they can direct team members to traces), but rather **contextual guidance** that helps investigators quickly identify where in a trace the problem actually occurred.

Our approach focuses on leveraging existing Langfuse trace data to automatically surface the most likely problematic spans within a session, providing visual highlighting and contextual annotations that guide investigators directly to root causes. Rather than building complex AI models, we'll use heuristics based on error patterns, latency anomalies, token usage spikes, and score correlations that are already available in Langfuse's trace data.

---

## Feature Set: Trace Resolution Workflow

### Epic 1: Problematic Span Identification & Highlighting

**User Story 1.1: Automatic Span Anomaly Detection**

**What:** When a user opens a low-scoring session in Langfuse, the system automatically analyzes all spans in the trace and identifies the most likely problematic spans using multiple signals:
- Spans with errors or exceptions
- Spans with unusually high latency (compared to historical baseline or other spans in the same trace)
- Spans with unexpected token usage patterns
- Spans that correlate with score degradation (e.g., if a span's output is used as input to a subsequent span that fails)
- Spans with negative feedback or user corrections

**User Steps:**
1. User navigates to Sessions view and filters for low-scoring sessions (score < threshold, e.g., < 3.0)
2. User clicks on a specific session to view its trace
3. System automatically analyzes the trace and identifies 1-3 "likely problematic spans"
4. These spans are visually highlighted with a red/orange border and a badge icon indicating the anomaly type (e.g., "Error", "High Latency", "Token Anomaly")
5. A collapsible panel appears at the top of the trace view titled "Investigation Hints" showing:
   - List of identified problematic spans with their anomaly reasons
   - Clicking a hint scrolls to and highlights that span in the trace
6. User can expand any highlighted span to see detailed information about why it was flagged

**Why:** This directly addresses the core pain point. Instead of team members manually scanning through potentially dozens of spans, the system immediately draws their attention to the spans most likely to contain the root cause. This reduces investigation time from minutes to seconds for the majority of cases.

---

**User Story 1.2: Span Context Annotations**

**What:** For each identified problematic span, provide contextual annotations that explain not just what went wrong, but why it matters in the context of this specific trace.

**User Steps:**
1. User clicks on a highlighted problematic span
2. A side panel opens (or expands inline) showing:
   - **Anomaly Summary**: "This span took 3.2s (2.5x longer than typical for this model)"
   - **Impact Chain**: Visual diagram showing how this span's output flows to subsequent spans
   - **Historical Comparison**: "Similar spans in other sessions average 1.2s latency"
   - **Suggested Investigation**: "Check if the input prompt length (2,847 tokens) exceeds model context limits"
3. User can see the exact input/output of the span with syntax highlighting
4. User can click "Mark as Root Cause" to annotate this span, which:
   - Adds a visual indicator to the trace
   - Logs the decision for future reference
   - Can be used to improve future anomaly detection

**Why:** Understanding *why* a span is problematic and *how* it impacts the overall session outcome helps team members make faster, more confident decisions. The impact chain visualization is particularly valuable because it shows the downstream effects, helping investigators understand the full scope of the issue.

---

### Epic 2: Guided Investigation Workflow

**User Story 2.1: Resolution Assignment with Context**

**What:** When assigning a session to a team member, the assigner can include pre-populated investigation hints and can mark specific spans as "needs attention" before assignment.

**User Steps:**
1. User (GenAI engineer/leader) reviews a low-scoring session and identifies problematic spans using Epic 1 features
2. User clicks "Assign for Resolution" button on the session
3. A modal opens with:
   - **Assignee Selection**: Dropdown of team members with Langfuse access
   - **Pre-filled Investigation Notes**: Automatically populated with the anomaly detection results (e.g., "3 spans flagged: Span #5 has error, Span #8 has high latency")
   - **Manual Span Selection**: User can click on additional spans in a trace preview to add them to the "focus areas"
   - **Priority Level**: High/Medium/Low based on session score and user input
   - **Custom Notes Field**: Optional additional context
4. User clicks "Assign" and the assignee receives:
   - Notification (in-app and/or email)
   - Direct link to the session that opens with the problematic spans already highlighted
   - The investigation notes visible in a sticky panel at the top of the trace view

**Why:** This ensures that when team members receive an assignment, they immediately see the same context the assigner identified. This eliminates the "chasing wrong parts" problem by providing a clear starting point. The pre-populated notes save time for the assigner while ensuring critical context isn't lost.

---

**User Story 2.2: Resolution Status Tracking**

**What:** Add a simple workflow for tracking investigation and resolution status directly within the session view.

**User Steps:**
1. When a session is assigned, a status badge appears: "Assigned to [Name] - In Progress"
2. The assignee can update status using a dropdown in the session header:
   - "Investigating" (default when opened)
   - "Root Cause Identified"
   - "Fix Implemented"
   - "Resolved"
   - "Needs Escalation"
3. When status changes to "Root Cause Identified", a required field appears:
   - "Root Cause Span": User selects the span(s) they identified
   - "Root Cause Description": Text field for explanation
4. When status changes to "Fix Implemented" or "Resolved":
   - Optional "Resolution Notes" field appears
   - User can link to a pull request, ticket, or external documentation
5. All status changes are logged in a timeline view within the session
6. The original assigner receives notifications on status changes

**Why:** This creates visibility into resolution progress without requiring constant check-ins. The structured root cause identification helps build a knowledge base over time and ensures that when issues are resolved, the learnings are captured. The "Needs Escalation" status provides a clear path when team members are stuck, addressing the constraint that preventing interruptions is more important than minimizing the leader's time.

---

### Epic 3: Session Comparison & Pattern Recognition

**User Story 3.1: Similar Session Discovery**

**What:** When investigating a problematic session, show other sessions with similar patterns to help identify if this is an isolated issue or part of a broader pattern.

**User Steps:**
1. User is viewing a problematic session with identified root cause spans
2. A panel appears titled "Similar Sessions" that shows:
   - Other sessions with the same error patterns in the same span types
   - Sessions with similar latency anomalies
   - Sessions with similar input/output patterns that also scored poorly
3. User can click on a similar session to open it in a side-by-side comparison view
4. The comparison view highlights:
   - Differences in inputs that might explain the variance
   - Common failure points across sessions
   - Whether the same root cause span appears in multiple sessions

**Why:** This helps team members understand if they're dealing with a one-off issue or a systemic problem. If multiple sessions share the same root cause, it indicates a higher-priority fix is needed. This also helps with prioritization—fixing one root cause that affects 50 sessions is more impactful than fixing 50 isolated issues.

---

## Success Metrics

**Primary Metrics (3 months post-launch):**
1. **Mean Time to Root Cause Identification (MTTRCI)**: Reduce by 40% from baseline
   - Measure: Time from opening a session to marking "Root Cause Identified"
   - Baseline: Current average (to be measured pre-launch via user interviews/surveys)

2. **Investigation Efficiency**: 60% of sessions have root cause identified within the first 3 spans examined
   - Measure: Number of spans expanded before root cause is marked
   - Target: Users should rarely need to expand more than 3-5 spans

3. **Reduction in Ad-hoc Requests**: 50% reduction in team members asking for help/clarification on assigned sessions
   - Measure: Count of messages/requests related to trace investigation (via support tickets, Slack, or in-app messaging if available)

**Secondary Metrics:**
4. **Feature Adoption**: 80% of assigned sessions use the "Assign for Resolution" workflow within 2 months
5. **Root Cause Accuracy**: 70% of marked root causes are confirmed as correct when fixes are implemented (measured via follow-up on "Fix Implemented" status)
6. **User Satisfaction**: 4.0+ out of 5.0 rating on "This feature helps me resolve issues faster" survey question

---

## Why These Features for Initial Release

**Epic 1 (Problematic Span Identification)** is the foundation—without it, team members still waste time scanning traces. This directly solves the stated problem and provides immediate value.

**Epic 2 (Guided Investigation Workflow)** builds on Epic 1 by ensuring the context is preserved during handoff. The assignment workflow prevents the "chasing wrong parts" problem by giving assignees the same starting point the assigner had.

**Epic 3 (Similar Session Discovery)** provides additional value but is lower priority. It helps with prioritization and pattern recognition but doesn't directly address the core pain of individual session investigation.

Together, Epics 1 and 2 create a complete workflow: identify the problem → assign with context → track resolution. Epic 3 can be added in a subsequent release if initial metrics show strong adoption of the first two epics.

---

## Technical Considerations

- All features leverage existing Langfuse data (spans, scores, latency, tokens, errors)
- No new data collection required
- Anomaly detection uses heuristics and statistical analysis (no ML training needed initially)
- Can be implemented incrementally: Epic 1 → Epic 2 → Epic 3
- UI changes are additive to existing Langfuse interface, maintaining familiarity

---

## Future Enhancements (Out of Scope for Initial Release)

- ML-based root cause prediction using historical resolution data
- Automated fix suggestions based on similar resolved sessions
- Integration with external ticketing systems (Jira, Linear, etc.)
- Team performance dashboards showing resolution velocity
- Proactive alerting when new sessions match known problematic patterns

