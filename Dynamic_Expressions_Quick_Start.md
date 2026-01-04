# Dynamic Expression Evaluations - Quick Start Guide

## Overview

This guide provides a quick start for using dynamic expression-based evaluations on agent session state JSON when tools are called dynamically.

## Problem Solved

**Challenge:** Agent builders need to create evaluation expressions at design time, but the tools called during agent execution are dynamic and unknown.

**Solution:** Pattern-based expression language that allows matching tools by patterns, categories, or schemas rather than exact names.

## Key Concepts

### 1. Pattern Matching

Instead of matching exact tool names:
```javascript
// ❌ Won't work - tool name is dynamic
agentLoop.steps[?name == "IdentifyRecordByName_179QZ0000008WCR"]
```

Use pattern matching:
```javascript
// ✅ Works - matches any tool starting with "IdentifyRecord"
agentLoop.steps[?name matches /^IdentifyRecord/]
```

### 2. Expression Syntax

**Path Access:**
```javascript
agentLoop.steps[0].name
agentLoop.steps[0].input.recordName
agentLoop.steps[0].output.searchResults
```

**Filter Expressions:**
```javascript
// Match by type
agentLoop.steps[?type == "ACTION_STEP"]

// Match by name pattern
agentLoop.steps[?name matches /^IdentifyRecord/]

// Match by field existence
agentLoop.steps[?has(input.recordName)]
```

**Functions:**
```javascript
count(agentLoop.steps[?type == "ACTION_STEP"])
sum(agentLoop.steps[?type == "ACTION_STEP"], durationMs)
avg(agentLoop.steps[?type == "ACTION_STEP"], durationMs)
max(agentLoop.steps[?type == "ACTION_STEP"], durationMs)
min(agentLoop.steps[?type == "ACTION_STEP"], durationMs)
```

**String Operations:**
```javascript
contains(agentLoop.steps[0].name, "Identify")
startsWith(agentLoop.steps[0].name, "Identify")
endsWith(agentLoop.steps[0].name, "ByName")
```

## Common Patterns

### Pattern 1: Check if Tool Was Called

```javascript
// Check if any record identification tool was called
count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0
```

### Pattern 2: Check Tool Output

```javascript
// Check if tool returned results
agentLoop.steps[?name matches /^IdentifyRecord/][0].output.searchResults.length > 0
```

### Pattern 3: Check Tool Input

```javascript
// Check if required input parameter was provided
agentLoop.steps[?name matches /^IdentifyRecord/][0].input.recordName != null
```

### Pattern 4: Aggregate Metrics

```javascript
// Check average execution time
avg(agentLoop.steps[?type == "ACTION_STEP"], durationMs) < 2000
```

### Pattern 5: Conditional Evaluation

```javascript
// Safely access tool output if tool was called
if (count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0) {
  agentLoop.steps[?name matches /^IdentifyRecord/][0].output.searchResults
} else {
  null
}
```

## Usage Examples

### Example 1: Basic Tool Check

**Expression:**
```javascript
count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0
```

**Purpose:** Verify that a record identification tool was called.

**Result:** `true` if any tool matching the pattern was called, `false` otherwise.

### Example 2: Output Validation

**Expression:**
```javascript
agentLoop.steps[?name matches /^IdentifyRecord/][0].output.searchResults.length > 0
```

**Purpose:** Check that the tool returned at least one search result.

**Result:** `true` if results were returned, `false` otherwise.

### Example 3: Performance Check

**Expression:**
```javascript
avg(agentLoop.steps[?type == "ACTION_STEP"], durationMs) < 2000
```

**Purpose:** Verify that average tool execution time is under 2 seconds.

**Result:** `true` if average is below threshold, `false` otherwise.

### Example 4: Complex Validation

**Expression:**
```javascript
count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0 && 
agentLoop.steps[?name matches /^IdentifyRecord/][0].output.searchResults.length > 0 &&
contains(agentLoop.steps[?name matches /^IdentifyRecord/][0].input, "Acme")
```

**Purpose:** Verify tool was called, returned results, and used correct input.

**Result:** `true` if all conditions are met, `false` otherwise.

## API Usage

### Evaluate Expression

```bash
POST /api/evaluations/expressions/evaluate
Content-Type: application/json

{
  "expression": "count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0",
  "session_state": { ... }
}
```

**Response:**
```json
{
  "result": true,
  "success": true,
  "expression": "count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0"
}
```

### Find Matching Tools

```bash
POST /api/evaluations/expressions/tools/match
Content-Type: application/json

{
  "pattern": "IdentifyRecord*",
  "session_state": { ... }
}
```

**Response:**
```json
{
  "matching_tools": [
    "IdentifyRecordByName_179QZ0000008WCR",
    "IdentifyRecordByEmail_179QZ0000008WCR"
  ],
  "count": 2,
  "pattern": "IdentifyRecord*"
}
```

### Get Templates

```bash
GET /api/evaluations/expressions/templates
```

**Response:**
```json
[
  {
    "name": "Tool Called Check",
    "expression": "count(agentLoop.steps[?name == '{toolName}']) > 0",
    "parameters": ["toolName"],
    "description": "Check if a specific tool was called"
  },
  ...
]
```

## Python Usage

```python
from src.evals.dynamic_expression_evaluator import EvaluationExpressionEvaluator

# Initialize with session state
session_state = {
    "agentLoop": {
        "steps": [
            {
                "name": "IdentifyRecordByName_179QZ0000008WCR",
                "type": "ACTION_STEP",
                "input": '{"recordName":"Acme"}',
                "output": '{"searchResults":[...]}',
                "durationMs": 1973
            }
        ]
    }
}

evaluator = EvaluationExpressionEvaluator(session_state)

# Evaluate expression
result = evaluator.evaluate(
    "count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0"
)
print(result)  # True
```

## Best Practices

### 1. Use Pattern Matching

✅ **Good:**
```javascript
agentLoop.steps[?name matches /^IdentifyRecord/]
```

❌ **Bad:**
```javascript
agentLoop.steps[?name == "IdentifyRecordByName_179QZ0000008WCR"]
```

### 2. Handle Missing Tools

✅ **Good:**
```javascript
if (count(agentLoop.steps[?name matches /Tool/]) > 0) {
  agentLoop.steps[?name matches /Tool/][0].output
} else {
  null
}
```

❌ **Bad:**
```javascript
agentLoop.steps[?name matches /Tool/][0].output  // May fail if tool not called
```

### 3. Use Descriptive Patterns

✅ **Good:**
```javascript
// Clear intent - matches all record identification tools
agentLoop.steps[?name matches /^IdentifyRecord/]
```

❌ **Bad:**
```javascript
// Too broad - matches many unrelated tools
agentLoop.steps[?name matches /Record/]
```

### 4. Test with Sample Data

Always test expressions with sample session states before deploying:
- Test with sessions that have the expected tools
- Test with sessions missing the expected tools
- Test with edge cases (empty steps, null values)

## Tool Naming Conventions

For best results, encourage consistent tool naming:

```
✅ Good naming patterns:
- IdentifyRecordByName_*
- IdentifyRecordByEmail_*
- GetRecordDetails_*
- UpdateRecord_*

❌ Inconsistent naming:
- findRecord
- GetAccount
- record_lookup
- IDENTIFY_RECORD
```

## Next Steps

1. **Read the Full Guide:** See `Dynamic_Tool_Evaluation_Expressions_Guide.md` for complete documentation
2. **Try the Prototype:** Open `dynamic_expression_builder_prototype.html` in a browser
3. **Explore Examples:** Check the examples in the guide for more patterns
4. **Build Your Own:** Use the templates and patterns to create custom evaluations

## Support

For questions or issues:
- Review the full guide: `Dynamic_Tool_Evaluation_Expressions_Guide.md`
- Check the implementation: `src/evals/dynamic_expression_evaluator.py`
- Test with the prototype: `dynamic_expression_builder_prototype.html`

---

**Quick Reference Card:**

| Operation | Syntax |
|-----------|--------|
| Path access | `agentLoop.steps[0].name` |
| Filter by type | `steps[?type == "ACTION_STEP"]` |
| Filter by pattern | `steps[?name matches /^Pattern/]` |
| Count | `count(array)` |
| Average | `avg(array, field)` |
| Contains | `contains(string, substring)` |
| Conditional | `if (condition) { true } else { false }` |

