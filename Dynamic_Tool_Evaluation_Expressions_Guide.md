# Dynamic Tool-Based Evaluation Expressions Guide

## Overview

This guide describes how to enable agent builders to create custom expression-based evaluations on agent session state JSON when the list of tools called is dynamic and unknown at design time.

## Problem Statement

Agent session state JSON includes:
- `agentLoop.steps[]` - Array of action steps executed during the session
- Each step contains: `name`, `input`, `output`, `type`, `startTimestamp`, `endTimestamp`, `durationMs`
- Tools called are **dynamic** - different sessions may call different tools
- Builders need to create evaluation expressions **at design time** without knowing which specific tools will be called

## Solution Architecture

### 1. Expression Language Design

We propose a **path-based expression language** with dynamic tool matching capabilities:

#### Core Expression Syntax

```javascript
// Basic path access
agentLoop.steps[0].name
agentLoop.steps[0].input.recordName
agentLoop.steps[0].output.searchResults

// Dynamic tool matching
agentLoop.steps[?name == "IdentifyRecordByName_*"].output
agentLoop.steps[?type == "ACTION_STEP"].input
agentLoop.steps[?name matches /^IdentifyRecord/].output

// Aggregation functions
count(agentLoop.steps[?type == "ACTION_STEP"])
sum(agentLoop.steps[?type == "ACTION_STEP"].durationMs)
avg(agentLoop.steps[?type == "ACTION_STEP"].durationMs)
max(agentLoop.steps[?type == "ACTION_STEP"].durationMs)
min(agentLoop.steps[?type == "ACTION_STEP"].durationMs)

// Conditional expressions
if (count(agentLoop.steps[?type == "ACTION_STEP"]) > 0) {
  agentLoop.steps[?type == "ACTION_STEP"][0].output
} else {
  null
}

// String operations
contains(agentLoop.steps[?type == "ACTION_STEP"][0].name, "IdentifyRecord")
startsWith(agentLoop.steps[?type == "ACTION_STEP"][0].name, "Identify")
endsWith(agentLoop.steps[?type == "ACTION_STEP"][0].name, "ByName")

// JSON path operations
jsonPath(agentLoop.steps[0].output, "$.searchResults[0].sObjectInfo.apiName")
jsonExtract(agentLoop.steps[0].input, "recordName")
```

### 2. Tool Pattern Matching Strategies

#### Strategy 1: Wildcard Matching
Match tools by name patterns using wildcards:

```javascript
// Match any tool starting with "IdentifyRecord"
agentLoop.steps[?name matches /^IdentifyRecord/]

// Match any tool ending with "ByName"
agentLoop.steps[?name matches /ByName$/]

// Match tools containing "Record"
agentLoop.steps[?name matches /Record/]
```

#### Strategy 2: Tool Category/Type Matching
Group tools by categories or types:

```javascript
// Match all record-related tools
agentLoop.steps[?name matches /(Identify|Get|Update|Create)Record/]

// Match all search-related tools
agentLoop.steps[?name matches /(Search|Find|Query)/]

// Match all data modification tools
agentLoop.steps[?name matches /(Create|Update|Delete)/]
```

#### Strategy 3: Tool Metadata Matching
Use tool metadata or tags for matching:

```javascript
// Match tools by category tag
agentLoop.steps[?metadata.category == "record_operation"]

// Match tools by purpose tag
agentLoop.steps[?metadata.purpose == "data_retrieval"]
```

#### Strategy 4: Input/Output Schema Matching
Match tools by their input/output structure:

```javascript
// Match tools that have "recordName" in input
agentLoop.steps[?has(input.recordName)]

// Match tools that return "searchResults" in output
agentLoop.steps[?has(output.searchResults)]

// Match tools with specific output structure
agentLoop.steps[?output.searchResults.length > 0]
```

### 3. Expression Builder UI Components

#### Component 1: Path Builder
Visual interface for building JSON paths:

```
┌─────────────────────────────────────────┐
│ Expression Builder                      │
├─────────────────────────────────────────┤
│                                         │
│  [agentLoop]                            │
│    └─ [steps]                           │
│         └─ [Filter: type == "ACTION"]    │
│              └─ [0]                     │
│                   └─ [output]           │
│                        └─ [searchResults]│
│                                         │
│  Expression:                            │
│  agentLoop.steps[?type == "ACTION_STEP"][0].output.searchResults │
│                                         │
│  [Preview] [Validate] [Save]            │
└─────────────────────────────────────────┘
```

#### Component 2: Tool Selector with Pattern Matching
Interface for selecting tools dynamically:

```
┌─────────────────────────────────────────┐
│ Tool Selection                          │
├─────────────────────────────────────────┤
│                                         │
│  Match Strategy:                        │
│  ○ Exact Name                           │
│  ● Pattern Match                        │
│  ○ Category/Tag                         │
│  ○ Schema Match                         │
│                                         │
│  Pattern:                               │
│  [IdentifyRecord*________________]      │
│                                         │
│  Preview Matches:                       │
│  ✓ IdentifyRecordByName_179QZ...        │
│  ✓ IdentifyRecordByEmail_179QZ...         │
│  ✗ GetAccountInfo_179QZ...              │
│                                         │
│  [Use Pattern] [Select Specific]        │
└─────────────────────────────────────────┘
```

#### Component 3: Expression Templates
Pre-built templates for common evaluation patterns:

```javascript
// Template: Check if specific tool was called
{
  name: "Tool Called Check",
  expression: "count(agentLoop.steps[?name == '{toolName}']) > 0",
  parameters: ["toolName"]
}

// Template: Check tool output value
{
  name: "Tool Output Check",
  expression: "agentLoop.steps[?name == '{toolName}'][0].output.{fieldPath} == '{expectedValue}'",
  parameters: ["toolName", "fieldPath", "expectedValue"]
}

// Template: Check tool input contains value
{
  name: "Tool Input Check",
  expression: "contains(agentLoop.steps[?name == '{toolName}'][0].input.{fieldPath}, '{expectedValue}')",
  parameters: ["toolName", "fieldPath", "expectedValue"]
}

// Template: Aggregate tool metrics
{
  name: "Tool Performance Check",
  expression: "avg(agentLoop.steps[?name matches '{toolPattern}'].durationMs) < {maxDuration}",
  parameters: ["toolPattern", "maxDuration"]
}
```

### 4. Evaluation Expression Examples

#### Example 1: Check if Record Identification Tool Was Called

```javascript
{
  name: "Record Identification Tool Called",
  expression: "count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0",
  expectedResult: true,
  description: "Verifies that a record identification tool was called during the session"
}
```

#### Example 2: Verify Record Search Output Contains Results

```javascript
{
  name: "Record Search Returned Results",
  expression: "agentLoop.steps[?name matches /IdentifyRecord/][0].output.searchResults.length > 0",
  expectedResult: true,
  description: "Checks that the record identification tool returned at least one result"
}
```

#### Example 3: Check Tool Input Parameters

```javascript
{
  name: "Record Name Provided in Input",
  expression: "agentLoop.steps[?name matches /IdentifyRecord/][0].input.recordName != null && agentLoop.steps[?name matches /IdentifyRecord/][0].input.recordName != ''",
  expectedResult: true,
  description: "Verifies that recordName parameter was provided to the identification tool"
}
```

#### Example 4: Aggregate Tool Performance

```javascript
{
  name: "Average Tool Execution Time",
  expression: "avg(agentLoop.steps[?type == 'ACTION_STEP'].durationMs) < 2000",
  expectedResult: true,
  description: "Checks that average tool execution time is under 2 seconds"
}
```

#### Example 5: Check Multiple Tools in Sequence

```javascript
{
  name: "Tools Called in Correct Order",
  expression: "indexOf(agentLoop.steps[?name matches /IdentifyRecord/]) < indexOf(agentLoop.steps[?name matches /GetRecordDetails/])",
  expectedResult: true,
  description: "Verifies that record identification happens before getting record details"
}
```

#### Example 6: Complex Nested Output Check

```javascript
{
  name: "Record API Name Extracted",
  expression: "jsonPath(agentLoop.steps[?name matches /IdentifyRecord/][0].output, '$.searchResults[0].sObjectInfo.apiName') != null",
  expectedResult: true,
  description: "Checks that the API name was successfully extracted from the search results"
}
```

### 5. Implementation Approach

#### Phase 1: Expression Parser

```python
from typing import Any, Dict, List
import re
import jsonpath_ng

class EvaluationExpressionParser:
    """Parses and evaluates dynamic tool-based expressions"""
    
    def __init__(self, session_state: Dict[str, Any]):
        self.session_state = session_state
        self.steps = session_state.get("agentLoop", {}).get("steps", [])
    
    def evaluate(self, expression: str) -> Any:
        """Evaluate an expression against the session state"""
        # Parse the expression
        parsed = self._parse_expression(expression)
        
        # Evaluate the parsed expression
        return self._evaluate_parsed(parsed)
    
    def _parse_expression(self, expression: str) -> Dict:
        """Parse expression into AST"""
        # Handle filter expressions: steps[?condition]
        filter_pattern = r'\[?\?([^\]]+)\]'
        
        # Handle function calls: count(), sum(), avg(), etc.
        function_pattern = r'(\w+)\(([^)]+)\)'
        
        # Handle path expressions: agentLoop.steps[0].name
        path_pattern = r'([\w\.]+)(\[.*?\])?'
        
        # Combine patterns for full parsing
        # Implementation details...
        return parsed_ast
    
    def _evaluate_parsed(self, parsed: Dict) -> Any:
        """Evaluate parsed AST"""
        if parsed["type"] == "path":
            return self._evaluate_path(parsed["path"])
        elif parsed["type"] == "filter":
            return self._evaluate_filter(parsed["filter"], parsed["target"])
        elif parsed["type"] == "function":
            return self._evaluate_function(parsed["function"], parsed["args"])
        # ... more cases
    
    def _evaluate_filter(self, condition: str, target: List[Dict]) -> List[Dict]:
        """Evaluate filter condition on target array"""
        # Parse condition: name == "value", name matches /pattern/, etc.
        if "matches" in condition:
            # Handle regex matching
            pattern_match = re.search(r'(\w+)\s+matches\s+/([^/]+)/', condition)
            if pattern_match:
                field = pattern_match.group(1)
                pattern = pattern_match.group(2)
                regex = re.compile(pattern)
                return [item for item in target if regex.match(str(item.get(field, "")))]
        
        elif "==" in condition:
            # Handle equality
            field, value = condition.split("==", 1)
            field = field.strip()
            value = value.strip().strip('"\'')
            return [item for item in target if str(item.get(field, "")) == value]
        
        # ... more condition types
        return []
    
    def _evaluate_function(self, func_name: str, args: List[Any]) -> Any:
        """Evaluate function call"""
        if func_name == "count":
            return len(args[0])
        elif func_name == "sum":
            field = args[1] if len(args) > 1 else None
            if field:
                return sum(item.get(field, 0) for item in args[0])
            return sum(args[0])
        elif func_name == "avg":
            field = args[1] if len(args) > 1 else None
            values = [item.get(field, 0) for item in args[0]] if field else args[0]
            return sum(values) / len(values) if values else 0
        # ... more functions
```

#### Phase 2: Expression Builder API

```python
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

router = APIRouter(prefix="/api/evaluations/expressions", tags=["evaluations"])

class ExpressionRequest(BaseModel):
    expression: str
    session_state: Dict[str, Any]

class ExpressionResponse(BaseModel):
    result: Any
    success: bool
    error: Optional[str] = None

class ToolPatternRequest(BaseModel):
    pattern: str
    session_state: Dict[str, Any]

class ToolPatternResponse(BaseModel):
    matching_tools: List[str]
    count: int

@router.post("/evaluate", response_model=ExpressionResponse)
async def evaluate_expression(request: ExpressionRequest):
    """Evaluate an expression against session state"""
    try:
        parser = EvaluationExpressionParser(request.session_state)
        result = parser.evaluate(request.expression)
        return ExpressionResponse(result=result, success=True)
    except Exception as e:
        return ExpressionResponse(
            result=None,
            success=False,
            error=str(e)
        )

@router.post("/tools/match", response_model=ToolPatternResponse)
async def match_tools(request: ToolPatternRequest):
    """Find tools matching a pattern in session state"""
    try:
        parser = EvaluationExpressionParser(request.session_state)
        steps = parser.steps
        
        # Convert pattern to regex
        pattern = request.pattern.replace("*", ".*")
        regex = re.compile(pattern)
        
        matching_tools = [
            step.get("name", "")
            for step in steps
            if regex.match(step.get("name", ""))
        ]
        
        return ToolPatternResponse(
            matching_tools=matching_tools,
            count=len(matching_tools)
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/templates")
async def get_expression_templates():
    """Get pre-built expression templates"""
    return {
        "templates": [
            {
                "name": "Tool Called Check",
                "expression": "count(agentLoop.steps[?name == '{toolName}']) > 0",
                "parameters": ["toolName"],
                "description": "Check if a specific tool was called"
            },
            {
                "name": "Tool Output Check",
                "expression": "agentLoop.steps[?name == '{toolName}'][0].output.{fieldPath} == '{expectedValue}'",
                "parameters": ["toolName", "fieldPath", "expectedValue"],
                "description": "Check if tool output matches expected value"
            },
            # ... more templates
        ]
    }
```

#### Phase 3: UI Components

```javascript
// Expression Builder Component
class ExpressionBuilder {
  constructor(sessionState) {
    this.sessionState = sessionState;
    this.expression = "";
    this.toolPatterns = [];
  }
  
  // Build path expression interactively
  buildPath(path) {
    // Visual path builder
    // Updates expression as user navigates JSON structure
  }
  
  // Add tool filter
  addToolFilter(pattern, condition) {
    // Add filter like: steps[?name matches /pattern/]
    const filter = `steps[?name matches /${pattern}/]`;
    this.expression = `agentLoop.${filter}`;
  }
  
  // Preview expression result
  async preview() {
    const response = await fetch('/api/evaluations/expressions/evaluate', {
      method: 'POST',
      body: JSON.stringify({
        expression: this.expression,
        session_state: this.sessionState
      })
    });
    return response.json();
  }
  
  // Find matching tools for pattern
  async findMatchingTools(pattern) {
    const response = await fetch('/api/evaluations/expressions/tools/match', {
      method: 'POST',
      body: JSON.stringify({
        pattern: pattern,
        session_state: this.sessionState
      })
    });
    return response.json();
  }
}
```

### 6. Best Practices

#### 6.1 Expression Design

1. **Use Pattern Matching for Dynamic Tools**
   - Prefer pattern matching over exact names: `name matches /^IdentifyRecord/` vs `name == "IdentifyRecordByName_179QZ..."`
   - Use wildcards for flexibility: `name matches /IdentifyRecord.*/`

2. **Handle Missing Tools Gracefully**
   - Use conditional checks: `if (count(steps[?name matches /Tool/]) > 0) { ... } else { false }`
   - Provide default values: `steps[?name matches /Tool/][0]?.output?.value ?? null`

3. **Validate Expression Syntax**
   - Test expressions against sample session states before saving
   - Provide syntax validation in the UI
   - Show preview results during expression building

4. **Document Expression Purpose**
   - Include clear descriptions for each expression
   - Document expected tool patterns
   - Provide example session states

#### 6.2 Tool Naming Conventions

Encourage consistent tool naming to enable pattern matching:

```javascript
// Good: Consistent naming patterns
"IdentifyRecordByName_179QZ0000008WCR"
"IdentifyRecordByEmail_179QZ0000008WCR"
"GetRecordDetails_179QZ0000008WCR"

// Pattern: /^IdentifyRecord/ matches all identification tools
// Pattern: /^GetRecord/ matches all retrieval tools
```

#### 6.3 Expression Testing

1. **Test with Multiple Session States**
   - Test with sessions that have different tools
   - Test with sessions missing expected tools
   - Test with edge cases (empty steps, null values)

2. **Validate Against Real Data**
   - Use actual session states from production
   - Test with historical sessions
   - Verify expression performance

### 7. Advanced Features

#### 7.1 Tool Metadata Registry

Maintain a registry of tool metadata to enable better matching:

```json
{
  "tools": [
    {
      "name": "IdentifyRecordByName_*",
      "category": "record_operation",
      "purpose": "data_retrieval",
      "input_schema": {
        "recordName": "string",
        "objectApiName": "string"
      },
      "output_schema": {
        "searchResults": "array"
      }
    }
  ]
}
```

#### 7.2 Expression Versioning

Support versioning of expressions to handle schema changes:

```javascript
{
  "expression": "agentLoop.steps[?name matches /IdentifyRecord/][0].output.searchResults",
  "version": "1.0",
  "schema_version": "2024-01-01",
  "migration_path": {
    "1.0": "1.1",
    "expression": "agentLoop.steps[?name matches /IdentifyRecord/][0].output.results"
  }
}
```

#### 7.3 Expression Composition

Allow combining multiple expressions:

```javascript
{
  "name": "Complex Evaluation",
  "expressions": [
    {
      "name": "Tool Called",
      "expression": "count(agentLoop.steps[?name matches /IdentifyRecord/]) > 0",
      "weight": 0.4
    },
    {
      "name": "Output Valid",
      "expression": "agentLoop.steps[?name matches /IdentifyRecord/][0].output.searchResults.length > 0",
      "weight": 0.6
    }
  ],
  "aggregation": "weighted_average",
  "threshold": 0.8
}
```

### 8. Example Evaluation Definitions

#### Complete Evaluation Example

```json
{
  "id": "eval_001",
  "name": "Record Identification Quality Check",
  "version": "1.0",
  "description": "Evaluates whether record identification tools are called correctly and return valid results",
  "criteria": [
    {
      "id": "criterion_001",
      "name": "Record Identification Tool Called",
      "expression": "count(agentLoop.steps[?name matches /^IdentifyRecord/]) > 0",
      "expectedResult": true,
      "weight": 0.3,
      "description": "Checks that at least one record identification tool was called"
    },
    {
      "id": "criterion_002",
      "name": "Record Name Provided",
      "expression": "agentLoop.steps[?name matches /^IdentifyRecord/][0].input.recordName != null && agentLoop.steps[?name matches /^IdentifyRecord/][0].input.recordName != ''",
      "expectedResult": true,
      "weight": 0.3,
      "description": "Verifies that recordName parameter was provided"
    },
    {
      "id": "criterion_003",
      "name": "Search Results Returned",
      "expression": "agentLoop.steps[?name matches /^IdentifyRecord/][0].output.searchResults.length > 0",
      "expectedResult": true,
      "weight": 0.4,
      "description": "Checks that the tool returned at least one search result"
    }
  ],
  "scoring": {
    "method": "weighted_average",
    "threshold": 0.8
  },
  "execution": {
    "runOnAllSessions": true,
    "frequency": "real-time"
  }
}
```

### 9. Implementation Checklist

- [ ] Expression parser implementation
- [ ] Pattern matching engine
- [ ] Expression builder UI components
- [ ] Tool pattern selector
- [ ] Expression templates library
- [ ] Expression validation and testing
- [ ] API endpoints for expression evaluation
- [ ] Tool metadata registry
- [ ] Expression versioning system
- [ ] Documentation and examples
- [ ] Performance optimization
- [ ] Error handling and debugging tools

---

**Document Version:** 1.0  
**Last Updated:** 2024  
**Status:** Design Guide

