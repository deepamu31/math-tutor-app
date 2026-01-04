# Testing Center Labeling Capability
## Strategy, User Experience, and Implementation Plan

**Document Version:** 2.0  
**Date:** January 2025  
**Product:** Agentforce Testing Center  
**Document Owner:** Product Management  
**Status:** Strategy Document

---

## Executive Summary

The Testing Center Labeling Capability enables users to provide structured, plain-English feedback on test case results, identifying root causes of failures and distinguishing between false positives, false negatives, and genuine issues. This feedback directly informs whether improvements are needed in the Agent, Test Case, or LLM Judge, creating a closed-loop improvement system with automated categorization and fix proposals.

**Key Value Propositions:**
- **50% reduction** in time to identify root cause of test failures
- **70% improvement** in test case quality through systematic feedback
- **3x faster** resolution of false positives/negatives
- **Automated categorization** and fix proposal generation
- **85%+** user satisfaction with test debugging workflow
- **Measurable improvement** in agent, test case, and judge accuracy

**Target Launch:** Q2 2025  
**Target Users:** QA Engineers, Test Engineers, Agent Managers, Product Managers

---

## Table of Contents

1. [Problem Statement](#1-problem-statement)
2. [Strategy Overview](#2-strategy-overview)
3. [User Personas](#3-user-personas)
4. [User Experience Design](#4-user-experience-design)
5. [Functional Requirements](#5-functional-requirements)
6. [Technical Architecture](#6-technical-architecture)
7. [Implementation Plan](#7-implementation-plan)
8. [Success Metrics](#8-success-metrics)
9. [Dependencies & Risks](#9-dependencies--risks)

---

## 1. Problem Statement

### 1.1 Current State Pain Points

**The Challenge:**
When test cases fail in Testing Center, users struggle to quickly identify whether the failure is due to:
- **Agent Issue**: The agent's behavior needs improvement
- **Test Case Issue**: The test case is incorrectly written or outdated
- **LLM Judge Issue**: The judge's evaluation criteria are incorrect or too strict/lenient

**Specific Pain Points:**

1. **Ambiguous Failure Reasons**
   - Test results show "FAILED" but no context on why
   - Users must manually investigate each failure
   - No systematic way to categorize failure types
   - Difficult to distinguish false positives from real issues

2. **No Feedback Loop**
   - Feedback on test quality exists only in user's mind
   - No way to track which test cases are problematic
   - Can't identify patterns in test failures
   - No mechanism to improve test cases based on learnings

3. **Inefficient Debugging**
   - Users spend significant time investigating failures
   - No structured approach to root cause analysis
   - Can't quickly identify if issue is with agent, test, or judge
   - Limited visibility into false positive/negative rates

4. **No Actionable Next Steps**
   - Even after identifying root cause, unclear what to do next
   - No automated suggestions for fixes
   - Manual process to create improvement tickets
   - No prioritization guidance

### 1.2 Opportunity

By implementing a labeling and feedback system with automated categorization, we can:
- Enable rapid root cause identification (50% faster)
- Create a feedback loop for continuous test improvement
- Reduce false positive/negative investigation time by 70%
- Automatically propose fixes based on labels
- Build a knowledge base of test case insights
- Enable data-driven test quality decisions

---

## 2. Strategy Overview

### 2.1 Core Strategy

**Four-Pillar Approach:**

1. **Plain-English Labeling**
   - Users add natural language labels explaining test failures
   - No technical jargon required
   - Flexible, free-form feedback
   - Supports multiple labels per test case

2. **Root Cause Classification**
   - Structured classification: Agent Issue, Test Case Issue, or LLM Judge Issue
   - Optional sub-classifications for granularity
   - Supports "Unknown" for cases requiring investigation

3. **False Positive/Negative Detection**
   - Explicit flagging of false positives (test says fail, but should pass)
   - Explicit flagging of false negatives (test says pass, but should fail)
   - Helps identify judge calibration issues

4. **Automated Categorization & Fix Proposals**
   - AI-powered analysis of labels to suggest root cause
   - Automatic generation of fix proposals
   - Integration with improvement workflows

### 2.2 Key Design Principles

1. **Minimal Friction**: Labeling should take <30 seconds per test case
2. **Flexible Input**: Support both structured and unstructured feedback
3. **Contextual**: Show relevant test execution details when labeling
4. **Actionable**: Labels should directly inform next steps
5. **Intelligent**: Auto-categorize and propose fixes
6. **Collaborative**: Share feedback across team members
7. **Traceable**: Link labels to specific test runs and versions

### 2.3 Integration Points

- **Testing Center UI**: Inline labeling in test results view
- **Test Case Management**: Labels visible in test case details
- **Agent Optimization Workflow**: Labels feed into agent improvement pipeline
- **Fix Proposal System**: Automated ticket creation based on labels
- **Analytics Dashboard**: Aggregate label data for insights
- **Export/Reporting**: Include labels in test reports

---

## 3. User Personas

### 3.1 Primary Persona: QA Engineer (Alex)

**Profile:**
- 5 years experience in QA
- Responsible for maintaining test suite for 3 agents
- Runs tests daily, reviews failures
- Needs to quickly identify and fix test issues

**Goals:**
- Quickly understand why tests are failing
- Identify and fix false positives/negatives
- Improve test case quality over time
- Get actionable fix proposals

**Pain Points:**
- Spends too much time investigating failures
- Can't easily distinguish agent vs test vs judge issues
- No way to track test case quality over time
- Unclear next steps after identifying issues

**Usage Pattern:**
- Reviews test results after each run
- Labels failures immediately while context is fresh
- Reviews auto-generated fix proposals
- Uses labels to prioritize fixes

### 3.2 Secondary Persona: Agent Manager (Jordan)

**Profile:**
- Manages agent performance and quality
- Reviews test results to identify agent issues
- Needs to prioritize agent improvements

**Goals:**
- Identify agent-specific issues quickly
- Understand test failure patterns
- Prioritize agent fixes based on test feedback
- Get automated fix proposals for agent issues

**Usage Pattern:**
- Reviews test results weekly
- Filters by "Agent Issue" labels
- Reviews auto-generated agent improvement proposals
- Creates tickets from proposals

### 3.3 Tertiary Persona: Test Engineer (Sam)

**Profile:**
- Creates and maintains test cases
- Responsible for test suite quality
- Needs to identify outdated or incorrect tests

**Goals:**
- Identify test cases that need updates
- Understand false positive/negative rates
- Improve test case accuracy
- Get suggestions for test case improvements

**Usage Pattern:**
- Reviews labels marked as "Test Case Issue"
- Reviews auto-generated test case update proposals
- Updates test cases based on feedback
- Monitors false positive/negative rates

---

## 4. User Experience Design

### 4.1 Core User Flows

#### Flow 1: Review Failures and Label

**Trigger:** User views test results with 7 failed test cases

**Steps:**
1. User sees test results table with 10 test cases (7 failed, 3 passed)
2. Failed tests are highlighted with clear status indicators
3. User clicks on a failed test case row
4. Test details panel opens showing:
   - Test case name and description
   - Expected vs actual results
   - Agent response
   - Judge evaluation and reasoning
   - Previous labels (if any)
5. User clicks "Add Label" button
6. Labeling modal opens with:
   - Plain text field for description
   - Root cause selector (Agent/Test Case/Judge/Unknown)
   - False positive/negative toggle
   - Optional tags
7. User enters feedback: "Agent skipped email verification step. Should ask for confirmation before sending reset link."
8. User selects "Agent Issue" as root cause
9. User clicks "Save Label"
10. System auto-categorizes and generates fix proposal
11. Fix proposal appears showing:
    - Suggested action: "Update Agent Prompt"
    - Priority: High
    - Estimated effort: 2 hours
    - Related test cases: 3
12. User can accept proposal to create improvement ticket

**Time to Complete:** <2 minutes per test case

#### Flow 2: Bulk Label and Auto-Categorize

**Trigger:** User wants to label multiple failures at once

**Steps:**
1. User selects multiple failed test cases (checkboxes)
2. User clicks "Bulk Label" button
3. Bulk labeling panel opens
4. User adds common description: "Agent behavior inconsistent across security tests"
5. User selects "Agent Issue" as common root cause
6. User clicks "Apply Labels"
7. System processes all labels
8. Auto-categorization runs on all labeled tests
9. Fix proposal summary appears:
    - 5 tests → Agent Prompt Update (High Priority)
    - 2 tests → Test Case Update (Medium Priority)
10. User reviews and accepts proposals

**Time to Complete:** <5 minutes for 7 tests

#### Flow 3: Review Auto-Generated Fix Proposals

**Trigger:** After labeling, system generates fix proposals

**Steps:**
1. User sees "Fix Proposals" panel after labeling
2. Proposals grouped by:
   - Agent Issues (5 proposals)
   - Test Case Issues (2 proposals)
   - Judge Issues (0 proposals)
3. Each proposal shows:
   - Test cases affected
   - Suggested fix action
   - Priority level
   - Estimated effort
   - Confidence score
4. User reviews each proposal
5. User can:
   - Accept → Creates improvement ticket
   - Modify → Edit proposal before creating ticket
   - Dismiss → Mark as reviewed, no action needed
6. Accepted proposals create tickets in appropriate system

#### Flow 4: Filter and Analyze by Labels

**Trigger:** User wants to see all tests with specific label types

**Steps:**
1. User navigates to test results view
2. User sees filter options:
   - Root cause filter (Agent/Test Case/Judge/All)
   - False positive/negative filter
   - Labeled/Unlabeled filter
   - Tag filter
3. User selects "Agent Issue" filter
4. Results show 5 tests with Agent Issue labels
5. User can see fix proposals for all filtered tests
6. User can bulk accept proposals

---

## 5. Functional Requirements

### 5.1 Core Labeling Features

#### FR-1.1: Add Plain-English Label (MUST)
- **Description**: Users can add a free-form text label describing test failure reason
- **Acceptance Criteria**:
  - Text field supports 10-500 characters
  - Labels can be added to individual test cases
  - Labels can be added to multiple test cases (bulk)
  - Labels are saved immediately
  - Labels are visible to all team members

#### FR-1.2: Root Cause Classification (MUST)
- **Description**: Users classify root cause as Agent, Test Case, Judge, or Unknown
- **Acceptance Criteria**:
  - Radio button selection for root cause
  - Only one root cause per label
  - Root cause is required field
  - Root cause visible in test results table
  - Filterable by root cause

#### FR-1.3: False Positive/Negative Flagging (MUST)
- **Description**: Users can flag tests as false positive or false negative
- **Acceptance Criteria**:
  - Checkbox for false positive
  - Checkbox for false negative
  - Both can be selected (rare but possible)
  - Flag visible in test results
  - Filterable by false positive/negative status

#### FR-1.4: Auto-Categorization (MUST)
- **Description**: System automatically suggests root cause based on label text
- **Acceptance Criteria**:
  - Analyzes label description using NLP
  - Suggests root cause with confidence score
  - User can accept or override suggestion
  - Learning improves over time
  - Handles edge cases gracefully

#### FR-1.5: Fix Proposal Generation (MUST)
- **Description**: System generates actionable fix proposals based on labels
- **Acceptance Criteria**:
  - Proposes specific actions (e.g., "Update Agent Prompt", "Update Test Case")
  - Assigns priority level (High/Medium/Low)
  - Estimates effort
  - Groups related test cases
  - Shows confidence score
  - User can accept/modify/dismiss proposals

### 5.2 Viewing and Filtering

#### FR-2.1: Label Display in Test Results (MUST)
- **Description**: Labels visible in test results table
- **Acceptance Criteria**:
  - Label count badge on each test row
  - Root cause indicator
  - False positive/negative indicator
  - Click to view full label details
  - Color coding by root cause type

#### FR-2.2: Filter by Labels (MUST)
- **Description**: Users can filter test results by label attributes
- **Acceptance Criteria**:
  - Filter by root cause type
  - Filter by false positive/negative
  - Filter by labeled/unlabeled
  - Filter by tags
  - Multiple filters can be combined

#### FR-2.3: Fix Proposals View (MUST)
- **Description**: Dedicated view for reviewing fix proposals
- **Acceptance Criteria**:
  - List of all proposals
  - Grouped by root cause type
  - Sortable by priority, effort, confidence
  - Bulk accept/modify/dismiss
  - Link to related test cases

---

## 6. Technical Architecture

### 6.1 Data Model

#### Label Entity
```typescript
interface TestCaseLabel {
  id: string;
  testCaseId: string;
  testRunId: string;
  
  // Label content
  description: string; // Plain English, 10-500 chars
  rootCause: 'AGENT_ISSUE' | 'TEST_CASE_ISSUE' | 'JUDGE_ISSUE' | 'UNKNOWN';
  isFalsePositive: boolean;
  isFalseNegative: boolean;
  tags: string[];
  
  // Auto-categorization
  suggestedRootCause?: string;
  categorizationConfidence?: number;
  
  // Metadata
  createdBy: string;
  createdAt: timestamp;
  updatedAt: timestamp;
}
```

#### Fix Proposal Entity
```typescript
interface FixProposal {
  id: string;
  rootCause: 'AGENT_ISSUE' | 'TEST_CASE_ISSUE' | 'JUDGE_ISSUE';
  suggestedAction: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  estimatedEffort: number; // hours
  confidence: number; // 0-1
  relatedTestCases: string[];
  relatedLabels: string[];
  status: 'PENDING' | 'ACCEPTED' | 'MODIFIED' | 'DISMISSED';
  createdTicketId?: string;
}
```

### 6.2 Auto-Categorization Service

```typescript
class AutoCategorizationService {
  async suggestRootCause(labelDescription: string): Promise<{
    rootCause: string;
    confidence: number;
  }>
  
  async generateFixProposal(
    labels: TestCaseLabel[],
    rootCause: string
  ): Promise<FixProposal>
  
  async groupRelatedLabels(
    labels: TestCaseLabel[]
  ): Promise<FixProposal[]>
}
```

### 6.3 API Design

```
POST   /api/v1/test-cases/{testCaseId}/labels
GET    /api/v1/test-cases/{testCaseId}/labels
POST   /api/v1/test-cases/{testCaseId}/labels/{labelId}/categorize
GET    /api/v1/fix-proposals
POST   /api/v1/fix-proposals/{proposalId}/accept
POST   /api/v1/fix-proposals/{proposalId}/dismiss
```

---

## 7. Implementation Plan

### 7.1 Phase 1: Foundation (Weeks 1-4)
**Goal**: Basic labeling and display

**Deliverables:**
- Data model and database schema
- Basic API endpoints (create, read)
- Simple labeling modal UI
- Label display in test results
- Basic filtering

### 7.2 Phase 2: Auto-Categorization (Weeks 5-8)
**Goal**: Intelligent categorization and fix proposals

**Deliverables:**
- Auto-categorization service
- Fix proposal generation
- Fix proposals UI
- Integration with ticket system

### 7.3 Phase 3: Enhanced Features (Weeks 9-12)
**Goal**: Complete feature set

**Deliverables:**
- Bulk labeling
- Advanced filtering
- Analytics dashboard
- Performance optimization

### 7.4 Phase 4: Polish & Integration (Weeks 13-16)
**Goal**: Production-ready system

**Deliverables:**
- UX improvements
- Mobile responsive design
- API documentation
- User training materials

---

## 8. Success Metrics

### 8.1 Primary Metrics
- **Time to Identify Root Cause**: 50% reduction (15min → 7.5min)
- **Test Case Quality**: 70% improvement
- **False Positive/Negative Resolution**: 3x faster
- **Fix Proposal Acceptance Rate**: >60%

### 8.2 Adoption Metrics
- **Label Coverage**: 60% of failed tests labeled within 24 hours
- **User Engagement**: 80% of active users create labels weekly
- **Auto-Categorization Accuracy**: >85%

---

## 9. Dependencies & Risks

### 9.1 Dependencies
- Testing Center Core (stable test execution)
- User Management (authentication/authorization)
- NLP Service (for auto-categorization)
- Ticket System (for fix proposals)

### 9.2 Risks & Mitigation
- **Low User Adoption**: Make labeling frictionless, provide clear value
- **Label Quality Issues**: Provide guidelines, suggest similar labels
- **Auto-Categorization Accuracy**: Start with rules-based, add ML over time
- **Performance at Scale**: Database indexing, caching, pagination

---

**Next Steps:**
1. Review and approve strategy
2. Create detailed mockups
3. Begin Phase 1 implementation
4. User research and validation



