# Agent Optimization Workflow - Video Script & Walkthrough Guide

## Video Overview
**Title:** Agentforce Agent Optimization Workflow - End-to-End Demonstration  
**Duration:** 8-10 minutes  
**Target Audience:** Product managers, engineers, stakeholders  
**Purpose:** Demonstrate the complete feedback-based agent optimization cycle

---

## Video Script

### Introduction (0:00 - 0:30)

**[Screen: Prototype homepage with header visible]**

**Narrator:** "Welcome to the Agentforce Agent Optimization Workflow demonstration. This system enables continuous, data-driven improvement of AI agents through systematic feedback loops, automated error analysis, and evaluation-driven refinement.

Today, I'll walk you through the complete end-to-end workflow, showing how we transform agent interactions into actionable improvements."

**[Click through navigation steps]**

**Narrator:** "The workflow consists of seven interconnected stages: Session Sampling, Error Labeling, Clustering & Analysis, Fix Creation, Evaluation Creation, Comparison, and Refinement. Let's start with Stage 1."

---

### Stage 1: Sample Sessions (0:30 - 1:30)

**[Screen: Stage 1 - Sample Sessions view]**

**Narrator:** "Stage 1 is Session Sampling. Here, we intelligently select agent sessions for review using multiple strategies."

**[Point to stats grid]**

**Narrator:** "You can see we have over 12,000 total sessions, with 1,234 sampled this week. The system uses a multi-strategy approach: 45% volume-based for high-impact sessions, 30% stratified for coverage, 20% based on error signals, and 5% random for baseline."

**[Point to session queue]**

**Narrator:** "The queue shows prioritized sessions. Session 1247 is marked high priority because it has 2 errors detected and received negative user feedback. Notice the priority badges and metadata showing customer, agent type, and error indicators."

**[Click on session]**

**Narrator:** "When I select a session, I can see all the details. This session from Acme Corp shows a thumbs down rating, indicating user dissatisfaction."

**[Click "Proceed to Error Labeling"]**

**Narrator:** "Let's move to the next stage to see how we label and analyze these errors."

---

### Stage 2: Label Errors (1:30 - 3:00)

**[Screen: Stage 2 - Error Labeling view]**

**Narrator:** "Stage 2 is Error Labeling. This is where agent managers review sessions and classify errors."

**[Point to chat replay]**

**Narrator:** "On the left, we see the full session replay. Notice the error highlighted in red - the agent sent a password reset link without verifying account ownership first. This is a critical security issue."

**[Point to error labeling panel]**

**Narrator:** "On the right, the error labeling panel allows managers to classify the error. We select the error type - in this case, 'Process Error' - set the severity to 'Critical', identify the root cause as 'Prompt Quality', and add a description."

**[Fill out form]**

**Narrator:** "I'll label this error with all the relevant details. The system captures this structured data for later analysis."

**[Point to labeled errors section]**

**Narrator:** "You can see we've already labeled 2 errors in this session. Both are process errors related to password reset verification, with different severity levels."

**[Click "Proceed to Clustering"]**

**Narrator:** "Now let's see how the system automatically clusters similar errors to identify patterns."

---

### Stage 3: Cluster & Analyze (3:00 - 4:30)

**[Screen: Stage 3 - Clustering Dashboard]**

**Narrator:** "Stage 3 is Clustering & Analysis. Here, the system automatically groups similar errors and calculates frequency statistics."

**[Point to stats]**

**Narrator:** "We've labeled 1,234 errors total, which have been grouped into 47 clusters. The top cluster has 234 errors, representing 18.9% of all errors."

**[Point to cluster list]**

**Narrator:** "The cluster list shows the most frequent error patterns. The top cluster is 'Password Reset Without Verification' with 234 errors - that's the pattern we just saw. Notice it's marked as increasing trend, which means this problem is getting worse over time."

**[Click on cluster]**

**Narrator:** "When I select a cluster, I can see detailed metrics: frequency, impact score, trend analysis, and root cause. The system identifies that the primary root cause is 'Prompt Quality' - meaning our agent prompts don't include explicit verification steps."

**[Point to representative examples]**

**Narrator:** "Below, we see representative error examples from this cluster. This helps understand the pattern and validate the clustering."

**[Point to action buttons]**

**Narrator:** "From here, we can either create a fix for this cluster, or create an evaluation to measure it. Let's create a fix first."

---

### Stage 4: Create Fixes (4:30 - 5:30)

**[Screen: Stage 4 - Create Fix]**

**Narrator:** "Stage 4 is Fix Creation. Based on the cluster analysis, we create targeted fixes."

**[Point to priority score]**

**Narrator:** "The system calculated a priority score of 8.7 out of 10, based on high frequency, critical severity, high impact, and low complexity. This makes it a high-priority fix."

**[Point to fix form]**

**Narrator:** "We select the fix type - in this case, 'Prompt Update' - and describe the fix. We're updating the password reset prompt to require account ownership verification before sending the reset link."

**[Fill out form]**

**Narrator:** "The expected impact is to reduce error frequency by 80%. This fix will be added to the queue for the engineering team to implement."

**[Point to fix queue]**

**Narrator:** "The fix queue shows all pending fixes. Once implemented, we'll track the actual impact and validate the improvement."

**[Click "Create Evaluation Instead"]**

**Narrator:** "But we also want to create an evaluation to measure this going forward. Let's do that next."

---

### Stage 5: Create Evaluations (5:30 - 6:30)

**[Screen: Stage 5 - Create Evaluation]**

**Narrator:** "Stage 5 is Evaluation Creation. We create evaluation criteria based on the error patterns we identified."

**[Point to evaluation type selector]**

**Narrator:** "Notice we can create different types of evaluations: error-based, custom, or hybrid. For this example, we'll use a standard error-based evaluation, but the system also supports custom evaluations for compliance, quality, or domain-specific requirements."

**[Point to criteria]**

**Narrator:** "We define evaluation criteria. For password reset security, we have three criteria: Account Ownership Verification, Email Address Confirmation, and Account Status Check. Each criterion has a clear requirement and test case."

**[Point to custom evaluation options]**

**Narrator:** "If we selected 'Custom Evaluation', we'd see additional options for execution mode, scoring method, and category. Custom evaluations allow us to measure proactive compliance and business requirements, not just reactive error detection."

**[Click "Create Evaluation"]**

**Narrator:** "Once created, this evaluation will be used to automatically assess all future sessions. Let's see how that works."

---

### Stage 6: Compare Evals (6:30 - 7:30)

**[Screen: Stage 6 - Compare Evaluations]**

**Narrator:** "Stage 6 is Evaluation Comparison. The system automatically runs evaluations against sessions."

**[Point to progress bar]**

**Narrator:** "The evaluation is running against 1,234 sessions. Notice it's running both error-based and custom evaluations in parallel, then aggregating the results."

**[Point to results]**

**Narrator:** "The results show a 73.2% pass rate - meaning 902 sessions passed all criteria, while 332 failed. The unified results combine both evaluation types for comprehensive assessment."

**[Point to breakdown]**

**Narrator:** "The breakdown shows that error-based evaluations found 234 failures focused on reactive error detection, while custom evaluations found 98 additional issues focused on proactive compliance. This demonstrates the value of both evaluation types working together."

**[Point to criterion performance]**

**Narrator:** "We can see criterion-level performance. Account Ownership Verification has only a 68% pass rate with 234 failures - confirming this is indeed a major issue that needs attention."

**[Click "Review Discrepancies"]**

**Narrator:** "But evaluations themselves can have errors. Let's review discrepancies to refine the evaluation."

---

### Stage 7: Refine Evals (7:30 - 9:00)

**[Screen: Stage 7 - Refine Evaluations]**

**Narrator:** "Stage 7 is Evaluation Refinement. Here we identify and fix errors in the evaluation criteria themselves."

**[Point to discrepancies]**

**Narrator:** "The system found 47 discrepancies: 12 false positives, 23 false negatives, and 12 coverage gaps. This means our evaluation criteria need refinement."

**[Point to false positive example]**

**Narrator:** "For example, this false positive shows that the evaluation marked a session as failing, but the agent actually did verify using customer ID. Our criteria were too strict - we need to accept multiple verification methods."

**[Point to false negative]**

**Narrator:** "This false negative shows the evaluation missed an error - the agent sent a reset to the wrong email, but the evaluation passed it. We need to add email validation to our criteria."

**[Point to coverage gap]**

**Narrator:** "This coverage gap shows a scenario we didn't account for - sending resets to emails that don't exist in the system. We need to add a new criterion for this."

**[Point to update form]**

**Narrator:** "We update the evaluation criteria based on these learnings. We make the verification criteria less strict, add email validation, and add a new criterion for email existence checks."

**[Click "Update Evaluation"]**

**Narrator:** "The evaluation is updated to version 2.4 with improved criteria. This refined evaluation will be used in the next cycle, creating a continuous improvement loop."

**[Point to completion card]**

**Narrator:** "The workflow is complete! We've sampled sessions, labeled errors, identified patterns, created fixes, built evaluations, compared results, and refined the system. This cycle repeats continuously, driving systematic improvement in agent performance."

---

### Conclusion (9:00 - 9:30)

**[Screen: Workflow complete view]**

**Narrator:** "This feedback-based optimization workflow transforms agent improvement from reactive, manual processes into systematic, data-driven systems. Key benefits include:

- 40% reduction in time-to-fix through systematic error identification
- 60% improvement in agent accuracy through evaluation-driven refinement  
- 3x increase in optimization velocity through automation
- Continuous learning and adaptation through feedback loops

The system scales with your agent volume and adapts to new error patterns automatically. Thank you for watching this demonstration."

---

## Recording Tips

### Preparation
1. **Open the prototype** in a browser (Chrome recommended)
2. **Set browser zoom to 100%** for consistent sizing
3. **Use a screen resolution** of at least 1920x1080
4. **Close unnecessary tabs** and applications
5. **Test audio** - ensure microphone is working

### Recording Settings
- **Resolution:** 1920x1080 or higher
- **Frame Rate:** 30fps minimum
- **Audio:** 44.1kHz, stereo
- **Format:** MP4 (H.264)

### Recording Tools
- **Mac:** QuickTime Player (built-in), ScreenFlow, Camtasia
- **Windows:** OBS Studio (free), Camtasia, ScreenRec
- **Online:** Loom, Screencastify, CloudApp

### Best Practices
1. **Speak clearly** and at a moderate pace
2. **Pause briefly** when clicking to show transitions
3. **Use cursor highlights** if available in recording software
4. **Record in one take** if possible, or edit seamlessly
5. **Add captions** for accessibility (optional)

### Post-Production
1. **Trim** any dead time at start/end
2. **Add title card** with video title
3. **Add transitions** between major sections (optional)
4. **Normalize audio** levels
5. **Export** in multiple formats (MP4 for web, MOV for editing)

---

## Alternative: Interactive Walkthrough Document

If video recording isn't feasible, I can create:
- A detailed step-by-step walkthrough with screenshots
- An interactive HTML guide with annotations
- A PowerPoint/Keynote presentation with speaker notes
- A written narrative with click-by-click instructions

Would you like me to create any of these alternatives?

