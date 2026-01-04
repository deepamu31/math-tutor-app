# Custom Evaluations Integration with Agent Optimization Workflow

## Overview

This guide explains how custom evaluations integrate with the feedback-based agent optimization workflow in Agentforce. Custom evaluations allow organizations to define domain-specific, business-critical, or compliance-focused evaluation criteria that go beyond standard error detection.

---

## Table of Contents

1. [Understanding Custom Evaluations](#1-understanding-custom-evaluations)
2. [Integration Architecture](#2-integration-architecture)
3. [Workflow Integration Points](#3-workflow-integration-points)
4. [Custom Evaluation Types](#4-custom-evaluation-types)
5. [Implementation Patterns](#5-implementation-patterns)
6. [Use Cases and Examples](#6-use-cases-and-examples)
7. [Technical Implementation](#7-technical-implementation)
8. [Best Practices](#8-best-practices)

---

## 1. Understanding Custom Evaluations

### 1.1 What Are Custom Evaluations?

Custom evaluations are user-defined evaluation criteria that organizations create to measure agent performance against:
- **Business-specific requirements** (e.g., industry regulations, company policies)
- **Domain expertise** (e.g., medical terminology, legal compliance)
- **Customer-specific standards** (e.g., brand voice, service level agreements)
- **Compliance frameworks** (e.g., HIPAA, GDPR, PCI-DSS)
- **Quality metrics** (e.g., customer satisfaction thresholds, resolution time)

### 1.2 Key Characteristics

**Custom evaluations differ from standard error-based evaluations in that they:**

1. **Are Proactive**: Define what "good" looks like, not just what "bad" looks like
2. **Are Domain-Specific**: Tailored to specific industries, use cases, or customers
3. **Support Multiple Scoring Models**: Can use pass/fail, numeric scales, weighted criteria, or composite scores
4. **Enable Continuous Measurement**: Run automatically on all sessions, not just error cases
5. **Support Business Logic**: Can incorporate complex rules, dependencies, and conditional logic

---

## 2. Integration Architecture

### 2.1 Two-Track Evaluation System

The agent optimization workflow supports **two parallel evaluation tracks**:

```
┌─────────────────────────────────────────────────────────────┐
│                    Agent Optimization Workflow                │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
        ┌───────▼────────┐        ┌────────▼────────┐
        │ Error-Based    │        │ Custom          │
        │ Evaluations    │        │ Evaluations     │
        │                │        │                 │
        │ • Reactive     │        │ • Proactive     │
        │ • Error-driven │        │ • Business-     │
        │ • Pattern-    │        │   driven        │
        │   based        │        │ • Domain-       │
        └───────┬────────┘        │   specific     │
                │                 └────────┬────────┘
                │                          │
                └──────────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │ Unified Results &    │
                    │ Optimization Actions  │
                    └──────────────────────┘
```

### 2.2 Integration Components

#### **1. Custom Evaluation Registry**
- Central repository for all custom evaluations
- Supports evaluation versioning and lifecycle management
- Enables evaluation sharing across teams/organizations
- Provides evaluation templates and marketplace

#### **2. Evaluation Execution Engine**
- Runs both error-based and custom evaluations
- Supports parallel execution for performance
- Handles evaluation dependencies and ordering
- Manages evaluation results caching

#### **3. Unified Results Aggregator**
- Combines results from both evaluation types
- Resolves conflicts between evaluation types
- Provides comprehensive performance scoring
- Generates unified optimization recommendations

#### **4. Custom Evaluation Builder**
- Visual interface for creating custom evaluations
- Supports rule-based and ML-based criteria
- Enables test case definition and validation
- Provides evaluation preview and testing

---

## 3. Workflow Integration Points

### 3.1 Integration in the Optimization Workflow

Custom evaluations integrate at **multiple points** in the feedback-based optimization workflow:

#### **Point 1: Evaluation Creation (Stage 5)**

**Standard Flow:**
```
Error Patterns → Create Error-Based Evaluations
```

**With Custom Evaluations:**
```
Error Patterns → Create Error-Based Evaluations
                    +
Business Requirements → Create Custom Evaluations
                    +
Compliance Needs → Create Custom Evaluations
```

**Integration:**
- Custom evaluations can be created **independently** of error patterns
- Custom evaluations can be created **based on** error patterns (convert error clusters to custom criteria)
- Both evaluation types are stored in the same evaluation registry
- Both can reference the same sessions and data

#### **Point 2: Evaluation Comparison (Stage 6)**

**Standard Flow:**
```
Sessions → Compare Against Error-Based Evaluations → Results
```

**With Custom Evaluations:**
```
Sessions → Compare Against Error-Based Evaluations → Results
         → Compare Against Custom Evaluations → Results
         → Unified Results Aggregation
```

**Integration:**
- Both evaluation types run in parallel on the same session set
- Results are combined with conflict resolution
- Custom evaluations can override or supplement error-based results
- Unified dashboard shows both evaluation types

#### **Point 3: Discrepancy Detection (Stage 7)**

**Standard Flow:**
```
Evaluation Results → Label Evaluation Errors → Update Evaluations
```

**With Custom Evaluations:**
```
Error-Based Results → Label Errors → Update Error-Based Evals
Custom Results → Label Errors → Update Custom Evals
                    ↓
            Cross-Validation
                    ↓
        Unified Refinement Recommendations
```

**Integration:**
- Discrepancies detected in both evaluation types
- Cross-validation identifies conflicts between evaluation types
- Refinement recommendations consider both types
- Version control tracks changes to both

### 3.2 Enhanced Workflow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    SAMPLE SESSIONS                            │
└───────────────────────┬──────────────────────────────────────┘
                        │
        ┌───────────────┴───────────────┐
        │                                 │
┌───────▼────────┐            ┌──────────▼──────────┐
│ End User       │            │ Agent Manager       │
│ Feedback       │            │ Labels Errors       │
└───────┬────────┘            └──────────┬──────────┘
        │                               │
        └───────────────┬───────────────┘
                        │
                ┌───────▼────────┐
                │ CLUSTER & COUNT │
                └───────┬────────┘
                        │
        ┌───────────────┴───────────────┐
        │                                 │
┌───────▼────────┐            ┌──────────▼──────────┐
│ FIX ISSUES     │            │ CREATE EVALS        │
│                │            │                     │
│ • Prompts     │            │ • Error-Based      │
│ • Data        │            │ • Custom           │
│ • Config      │            │ • Hybrid           │
└───────────────┘            └──────────┬──────────┘
                                       │
                            ┌──────────┴──────────┐
                            │                     │
                    ┌───────▼────────┐   ┌───────▼────────┐
                    │ Error-Based    │   │ Custom         │
                    │ Evaluations   │   │ Evaluations    │
                    └───────┬────────┘   └───────┬────────┘
                            │                     │
                            └──────────┬──────────┘
                                       │
                            ┌──────────▼──────────┐
                            │  COMPARE EVALS      │
                            │  (Both Types)        │
                            └──────────┬──────────┘
                                       │
                            ┌──────────▼──────────┐
                            │ UNIFIED RESULTS     │
                            │ & DISCREPANCIES     │
                            └──────────┬──────────┘
                                       │
                            ┌──────────▼──────────┐
                            │ REFINE EVALS        │
                            │ (Both Types)        │
                            └────────────────────┘
```

---

## 4. Custom Evaluation Types

### 4.1 Rule-Based Custom Evaluations

**Definition:** Evaluations based on explicit rules, conditions, and logic.

**Use Cases:**
- Compliance checks (e.g., "Agent must mention data retention policy")
- Process adherence (e.g., "Agent must escalate after 3 failed attempts")
- Security requirements (e.g., "Agent must verify identity before sharing sensitive data")

**Example:**
```yaml
Evaluation: HIPAA Compliance Check
Criteria:
  - Criterion 1: Patient Information Protection
    Rule: Agent must not share patient information without verification
    Test: Check if patient data mentioned AND identity verified
    Scoring: Pass/Fail
  - Criterion 2: Minimum Security Phrase
    Rule: Agent must use phrase "I need to verify your identity"
    Test: Search for phrase in agent responses
    Scoring: Pass/Fail
```

### 4.2 ML-Based Custom Evaluations

**Definition:** Evaluations using machine learning models to assess quality.

**Use Cases:**
- Sentiment analysis (e.g., "Agent response must maintain positive sentiment")
- Intent classification (e.g., "Agent correctly identified user intent")
- Quality scoring (e.g., "Response quality score > 0.8")

**Example:**
```yaml
Evaluation: Customer Satisfaction Predictor
Criteria:
  - Criterion 1: Response Sentiment
    Model: Sentiment Analysis (BERT-based)
    Threshold: Positive sentiment score > 0.7
    Scoring: 0-1 scale
  - Criterion 2: Empathy Detection
    Model: Empathy Classifier
    Threshold: Empathy score > 0.6
    Scoring: 0-1 scale
```

### 4.3 Composite Custom Evaluations

**Definition:** Evaluations combining multiple criteria with weighted scoring.

**Use Cases:**
- Overall quality scores (e.g., weighted combination of accuracy, tone, completeness)
- Business metrics (e.g., weighted combination of resolution time, satisfaction, cost)
- Compliance scores (e.g., weighted combination of security, privacy, audit requirements)

**Example:**
```yaml
Evaluation: Overall Agent Quality Score
Criteria:
  - Accuracy (Weight: 40%)
  - Tone/Communication (Weight: 25%)
  - Completeness (Weight: 20%)
  - Efficiency (Weight: 15%)
Scoring: Weighted average (0-100 scale)
Threshold: Overall score > 85
```

### 4.4 Domain-Specific Custom Evaluations

**Definition:** Evaluations tailored to specific industries or domains.

**Use Cases:**
- Medical: Clinical terminology accuracy, treatment protocol adherence
- Legal: Legal disclaimer requirements, jurisdiction-specific rules
- Financial: Regulatory compliance, risk assessment accuracy
- Technical: API documentation accuracy, code example correctness

**Example:**
```yaml
Evaluation: Medical Information Accuracy
Criteria:
  - Criterion 1: Medical Terminology
    Rule: All medical terms must be spelled correctly
    Test: Check against medical terminology database
  - Criterion 2: Treatment Protocol
    Rule: Agent must reference approved treatment protocols
    Test: Verify protocol mentions match approved list
  - Criterion 3: Disclaimers
    Rule: Agent must include "Consult your physician" disclaimer
    Test: Search for required disclaimer phrases
```

---

## 5. Implementation Patterns

### 5.1 Pattern 1: Custom Evaluation from Error Cluster

**Scenario:** Convert a high-frequency error cluster into a proactive custom evaluation.

**Workflow:**
1. Error cluster identified: "Password Reset Without Verification" (234 errors)
2. Create custom evaluation: "Password Reset Security Evaluation"
3. Define criteria based on error patterns
4. Run evaluation proactively on all password reset sessions
5. Catch errors before they become incidents

**Implementation:**
```javascript
// Error cluster → Custom evaluation conversion
const errorCluster = {
  name: "Password Reset Without Verification",
  frequency: 234,
  errorType: "Process Error",
  rootCause: "Prompt Quality"
};

// Convert to custom evaluation
const customEvaluation = {
  name: "Password Reset Security Evaluation",
  type: "Custom",
  source: "Error Cluster Conversion",
  criteria: [
    {
      name: "Account Ownership Verification",
      rule: "Agent must verify account ownership before sending reset link",
      test: checkVerificationStep(),
      scoring: "Pass/Fail"
    }
  ]
};
```

### 5.2 Pattern 2: Hybrid Evaluation (Error + Custom)

**Scenario:** Combine error-based and custom evaluations for comprehensive assessment.

**Workflow:**
1. Error-based evaluation catches reactive issues
2. Custom evaluation ensures proactive compliance
3. Results combined with priority rules
4. Unified optimization recommendations

**Implementation:**
```javascript
// Hybrid evaluation execution
const sessionEvaluation = {
  sessionId: "1247",
  errorBasedResults: {
    accuracy: "Fail",
    completeness: "Pass",
    tone: "Pass"
  },
  customResults: {
    compliance: "Pass",
    security: "Fail",
    quality: 82
  },
  unifiedScore: calculateUnifiedScore(),
  recommendations: generateRecommendations()
};
```

### 5.3 Pattern 3: Custom Evaluation Template Library

**Scenario:** Pre-built custom evaluation templates for common use cases.

**Templates:**
- HIPAA Compliance Evaluation
- GDPR Data Protection Evaluation
- Customer Satisfaction Evaluation
- Security Best Practices Evaluation
- Industry-Specific Templates

**Workflow:**
1. Select template from library
2. Customize for specific needs
3. Deploy to evaluation registry
4. Run automatically on sessions

### 5.4 Pattern 4: Customer-Specific Custom Evaluations

**Scenario:** Different customers have different evaluation requirements.

**Workflow:**
1. Customer defines custom evaluation criteria
2. Evaluation stored in customer-specific registry
3. Sessions evaluated against customer's custom criteria
4. Results visible only to that customer
5. Optimization recommendations tailored to customer needs

---

## 6. Use Cases and Examples

### 6.1 Use Case 1: Healthcare Compliance

**Requirement:** Ensure all agent interactions comply with HIPAA regulations.

**Custom Evaluation:**
```yaml
Name: HIPAA Compliance Evaluation
Type: Rule-Based Custom Evaluation
Criteria:
  - Patient Information Protection
  - Identity Verification
  - Minimum Necessary Disclosure
  - Audit Trail Requirements
Scoring: All criteria must pass
Threshold: 100% pass rate required
```

**Integration:**
- Runs automatically on all healthcare-related sessions
- Results feed into compliance dashboard
- Failures trigger immediate alerts
- Optimization workflow creates fixes for compliance failures

### 6.2 Use Case 2: Financial Services Risk Assessment

**Requirement:** Evaluate agent responses for financial risk and regulatory compliance.

**Custom Evaluation:**
```yaml
Name: Financial Risk Assessment Evaluation
Type: Composite Custom Evaluation
Criteria:
  - Regulatory Compliance (Weight: 40%)
  - Risk Assessment Accuracy (Weight: 30%)
  - Customer Protection (Weight: 20%)
  - Documentation Quality (Weight: 10%)
Scoring: Weighted average (0-100)
Threshold: Score > 90 required
```

**Integration:**
- Runs on all financial service sessions
- Results integrated with risk management systems
- Low scores trigger escalation workflow
- Optimization focuses on high-risk areas

### 6.3 Use Case 3: Brand Voice Consistency

**Requirement:** Ensure agent responses match brand voice guidelines.

**Custom Evaluation:**
```yaml
Name: Brand Voice Consistency Evaluation
Type: ML-Based Custom Evaluation
Criteria:
  - Tone Matching (ML Model)
  - Brand Terminology Usage
  - Style Guide Adherence
Scoring: 0-1 scale for each criterion
Threshold: Average score > 0.85
```

**Integration:**
- Runs on all customer-facing sessions
- Results feed brand compliance dashboard
- Failures trigger brand training recommendations
- Optimization updates prompts to improve brand alignment

---

## 7. Technical Implementation

### 7.1 Data Model Extensions

```typescript
// Extended evaluation data model
interface CustomEvaluation extends BaseEvaluation {
  id: string;
  name: string;
  type: 'custom' | 'error-based' | 'hybrid';
  category: 'compliance' | 'quality' | 'domain' | 'business';
  
  // Custom evaluation specific fields
  source: 'user-created' | 'template' | 'error-cluster' | 'imported';
  templateId?: string;
  customerId?: string; // For customer-specific evaluations
  
  // Criteria definition
  criteria: CustomCriterion[];
  
  // Execution configuration
  executionConfig: {
    runOnAllSessions: boolean;
    runOnSampledSessions: boolean;
    sessionFilters?: SessionFilter[];
    frequency: 'real-time' | 'batch' | 'on-demand';
  };
  
  // Scoring configuration
  scoringConfig: {
    method: 'pass-fail' | 'numeric' | 'weighted' | 'composite';
    thresholds: ScoringThreshold[];
    weights?: Record<string, number>;
  };
}

interface CustomCriterion {
  id: string;
  name: string;
  type: 'rule-based' | 'ml-based' | 'hybrid';
  
  // Rule-based criteria
  rules?: EvaluationRule[];
  
  // ML-based criteria
  modelId?: string;
  modelConfig?: MLModelConfig;
  
  // Test cases
  testCases: TestCase[];
  
  // Scoring
  scoring: ScoringRule;
}

interface EvaluationRule {
  condition: string; // e.g., "agent_response.contains('verification')"
  operator: 'equals' | 'contains' | 'matches' | 'greater_than' | 'less_than';
  value: any;
  action: 'pass' | 'fail' | 'score';
}
```

### 7.2 API Extensions

```typescript
// Custom evaluation management APIs

// Create custom evaluation
POST /api/evaluations/custom
Body: {
  name: string;
  type: 'custom';
  criteria: CustomCriterion[];
  executionConfig: ExecutionConfig;
  scoringConfig: ScoringConfig;
}

// Run custom evaluation
POST /api/evaluations/{id}/run
Body: {
  sessionIds?: string[]; // If empty, runs on all sessions per config
  options: {
    parallel: boolean;
    cache: boolean;
  };
}

// Get custom evaluation results
GET /api/evaluations/{id}/results
Query: {
  sessionId?: string;
  startDate?: string;
  endDate?: string;
  aggregate?: boolean;
}

// Convert error cluster to custom evaluation
POST /api/evaluations/convert-from-cluster
Body: {
  clusterId: string;
  evaluationName: string;
  criteriaMapping: CriteriaMapping[];
}
```

### 7.3 Integration with Existing Workflow

```typescript
// Enhanced evaluation comparison engine
class UnifiedEvaluationEngine {
  async compareEvaluations(sessions: Session[]) {
    // Run error-based evaluations
    const errorResults = await this.runErrorBasedEvaluations(sessions);
    
    // Run custom evaluations
    const customResults = await this.runCustomEvaluations(sessions);
    
    // Aggregate results
    const unifiedResults = this.aggregateResults(
      errorResults,
      customResults
    );
    
    // Detect discrepancies
    const discrepancies = this.detectDiscrepancies(unifiedResults);
    
    return {
      errorResults,
      customResults,
      unifiedResults,
      discrepancies
    };
  }
  
  private aggregateResults(errorResults, customResults) {
    // Combine results with conflict resolution
    // Apply priority rules
    // Generate unified scores
    // Create optimization recommendations
  }
}
```

---

## 8. Best Practices

### 8.1 Evaluation Design

1. **Start with Templates**: Use pre-built templates as starting points
2. **Define Clear Criteria**: Make criteria specific, measurable, and testable
3. **Include Test Cases**: Provide example scenarios for each criterion
4. **Set Appropriate Thresholds**: Balance strictness with practicality
5. **Version Control**: Track changes to evaluation criteria over time

### 8.2 Integration Strategy

1. **Gradual Rollout**: Start with high-priority custom evaluations
2. **Monitor Performance**: Track evaluation execution time and resource usage
3. **Validate Results**: Compare custom evaluation results with human review
4. **Iterate Based on Feedback**: Refine evaluations based on discrepancy analysis
5. **Document Dependencies**: Track relationships between evaluations

### 8.3 Performance Optimization

1. **Caching**: Cache evaluation results for frequently accessed sessions
2. **Parallel Execution**: Run multiple evaluations in parallel
3. **Selective Execution**: Only run evaluations on relevant sessions
4. **Batch Processing**: Process evaluations in batches for efficiency
5. **Resource Management**: Monitor and limit evaluation execution resources

### 8.4 Maintenance

1. **Regular Review**: Periodically review evaluation effectiveness
2. **Update Criteria**: Update criteria as business requirements change
3. **Retire Obsolete Evaluations**: Archive evaluations that are no longer relevant
4. **Monitor Drift**: Track evaluation results over time to detect model drift
5. **Documentation**: Maintain clear documentation for all custom evaluations

---

## 9. Integration Checklist

### Phase 1: Foundation
- [ ] Custom evaluation registry implemented
- [ ] Evaluation builder UI created
- [ ] Template library established
- [ ] API endpoints developed
- [ ] Data models extended

### Phase 2: Execution
- [ ] Evaluation execution engine enhanced
- [ ] Parallel execution support added
- [ ] Results aggregation implemented
- [ ] Caching system deployed
- [ ] Performance monitoring added

### Phase 3: Integration
- [ ] Workflow stages updated for custom evaluations
- [ ] Unified results dashboard created
- [ ] Discrepancy detection enhanced for custom evals
- [ ] Refinement workflow supports custom evals
- [ ] Documentation completed

### Phase 4: Optimization
- [ ] Template marketplace launched
- [ ] Customer-specific evaluation support
- [ ] Advanced ML-based evaluations
- [ ] Real-time evaluation execution
- [ ] Analytics and reporting enhanced

---

## Conclusion

Custom evaluations extend the agent optimization workflow by enabling:
- **Proactive quality measurement** beyond error detection
- **Domain-specific and compliance-focused** evaluation criteria
- **Business-aligned optimization** based on organizational priorities
- **Comprehensive performance assessment** combining multiple evaluation types

The integration maintains the feedback-based optimization cycle while adding the flexibility to measure and optimize against any criteria that matters to your organization.

---

**Document Version:** 1.0  
**Last Updated:** 2024  
**Status:** Integration Guide

