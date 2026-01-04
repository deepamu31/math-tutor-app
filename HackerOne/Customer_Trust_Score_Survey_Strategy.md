# Customer Trust Score (CTS) - Survey Frequency and Methodology

## Current Framework Definition

**Customer Trust Score (CTS)**
- Quarterly survey of Customer Advisory Board and enterprise customers
- 0-100 scale across trust dimensions
- Target: 85+ by end of Year 1

---

## Recommended Survey Frequency Strategy

### Multi-Tier Approach

**Rationale:** Different customer segments and use cases require different survey frequencies. A one-size-fits-all approach risks survey fatigue while missing critical signals.

---

### Tier 1: Core Survey (Quarterly - Every 3 Months)

**Frequency:** Quarterly
**Timing:** End of each quarter (March, June, September, December)

**Target Audience:**
- Customer Advisory Board (CAB) members (8 customers)
- Enterprise customers using AI features (all)

**Survey Structure:**
- **Comprehensive survey** covering all 5 trust pillars
- **15-20 questions** with detailed responses
- **20-30 minutes** to complete
- **Multi-dimensional scoring** (Data Governance, Transparency, Security, Compliance, Validation)

**Rationale:**
1. **Quarterly Balance:** Frequent enough to catch trends, not so frequent as to cause fatigue
2. **Enterprise B2B Standard:** Quarterly aligns with enterprise business review cycles
3. **Actionable Cadence:** Provides 4 data points per year for trend analysis
4. **CAB Alignment:** Quarterly matches CAB workshop schedule (ideal for discussion)

**Survey Distribution:**
- Email invitation with personalized link
- Reminder after 1 week for non-responders
- Final reminder after 2 weeks
- Close survey after 3 weeks

---

### Tier 2: Pulse Surveys (Monthly - Lightweight)

**Frequency:** Monthly
**Timing:** Middle of each month

**Target Audience:**
- Active AI feature users (subset of enterprise customers)
- Recent adopters (first 90 days of AI feature usage)

**Survey Structure:**
- **Lightweight survey** - 3-5 key questions
- **2-5 minutes** to complete
- **Single question per pillar** (most critical trust indicator)
- **Optional comment field** for feedback

**Rationale:**
1. **Early Signal Detection:** Catch trust issues quickly in first 90 days
2. **Low Burden:** Minimal time investment increases response rates
3. **Trend Identification:** Monthly pulses reveal emerging patterns before quarterly survey
4. **Activation Focus:** Monitor trust-building in critical early adoption period

**Key Questions (Rotating Focus):**
- Month 1: "How confident are you in our data governance controls?" (1-10)
- Month 2: "How well do you understand our AI decision explanations?" (1-10)
- Month 3: "How secure do you feel our AI platform is?" (1-10)
- Month 4: "How well do we meet your compliance requirements?" (1-10)
- Month 5: "How well can you verify our trust claims?" (1-10)
- Repeat cycle

---

### Tier 3: Event-Triggered Surveys (As Needed)

**Frequency:** Triggered by events
**Timing:** Within 48 hours of trigger event

**Trigger Events:**
- Security incident (actual or perceived)
- Major feature launch requiring new data access
- Framework enhancement or change
- Customer-reported trust concern
- Regulatory change affecting AI systems

**Survey Structure:**
- **Focused survey** on specific event
- **5-10 questions** related to trigger
- **10-15 minutes** to complete
- **Immediate distribution** to affected customers

**Rationale:**
1. **Rapid Response:** Measure trust impact immediately after events
2. **Targeted Feedback:** Focus on specific concern, not comprehensive
3. **Proactive Management:** Address trust issues before they escalate
4. **Customer Care:** Shows responsiveness to customer concerns

---

### Tier 4: Annual Comprehensive Survey (Year-End)

**Frequency:** Annual
**Timing:** End of fiscal year (December)

**Target Audience:**
- All enterprise customers (not just AI users)
- Broader participation for baseline comparison

**Survey Structure:**
- **Comprehensive annual review**
- **30-40 questions** covering all framework aspects
- **30-45 minutes** to complete
- **Benchmarking against industry standards**
- **Open-ended sections** for detailed feedback

**Rationale:**
1. **Baseline Establishment:** Annual benchmark for year-over-year comparison
2. **Comprehensive Assessment:** Deep dive into all trust dimensions
3. **Strategic Planning:** Inform framework v2.0 development
4. **Market Positioning:** Compare against industry benchmarks

---

## Recommended Survey Frequency Summary

| Tier | Frequency | Audience | Duration | Purpose |
|------|-----------|----------|----------|---------|
| **Tier 1: Core** | Quarterly (Q) | CAB + Enterprise AI users | 20-30 min | Comprehensive trust measurement |
| **Tier 2: Pulse** | Monthly (M) | Active AI users, New adopters | 2-5 min | Early signal detection |
| **Tier 3: Event** | As needed | Affected customers | 10-15 min | Event impact measurement |
| **Tier 4: Annual** | Yearly (Y) | All enterprise customers | 30-45 min | Baseline and benchmarking |

---

## CTS Calculation Methodology

### Quarterly Core Survey Calculation

**Scoring Structure:**

1. **Pillar-Level Scores (0-100 each):**
   - Data Governance: 0-100
   - AI Transparency: 0-100
   - Security: 0-100
   - Compliance: 0-100
   - Continuous Validation: 0-100

2. **Overall CTS Calculation:**
   - **Option A (Simple Average):** Average of all 5 pillar scores
   - **Option B (Weighted Average):** Weight pillars based on customer priority (e.g., Security 30%, Data Governance 25%, Transparency 20%, Compliance 15%, Validation 10%)
   - **Option C (Customer-Weighted):** Let customers specify pillar importance, then calculate weighted average

**Recommendation:** Start with **Option A (Simple Average)** for Year 1, then evolve to **Option B (Weighted)** based on CAB feedback.

**Example Calculation:**
```
Customer ABC Trust Scores:
- Data Governance: 88
- AI Transparency: 85
- Security: 92
- Compliance: 87
- Continuous Validation: 86

CTS = (88 + 85 + 92 + 87 + 86) / 5 = 87.6
Rounded to 88/100
```

---

### Monthly Pulse Survey Calculation

**Pulse CTS Calculation:**
- Average of monthly pulse scores (one question per pillar, rotating monthly)
- Lower weight (30%) in overall CTS vs. quarterly (70%)
- Used for trend identification, not primary metric

**Combined CTS:**
```
CTS = (Quarterly Score × 0.7) + (Monthly Pulse Average × 0.3)
```

---

## Survey Response Rate Targets

| Survey Tier | Target Response Rate | Minimum for Validity |
|-------------|---------------------|---------------------|
| Quarterly (CAB) | 100% | 100% (small sample) |
| Quarterly (Enterprise) | 60%+ | 40% |
| Monthly Pulse | 40%+ | 25% |
| Event-Triggered | 80%+ | 60% |
| Annual Comprehensive | 50%+ | 30% |

**Note:** CAB members have higher expectations (100% response) due to their advisory role and smaller sample size.

---

## Survey Design Best Practices

### Question Structure

**For Each Pillar, Ask:**

1. **Overall Trust Question (Primary Score):**
   - "On a scale of 0-100, how much do you trust HackerOne AI with your data for [pillar]?" (0 = No Trust, 100 = Complete Trust)

2. **Specific Capability Questions (Supporting):**
   - "How well does HackerOne meet your needs for [specific capability]?" (1-10 scale)
   - Examples:
     - Data Governance: "How well do you understand where your data is stored?"
     - Transparency: "How clear are AI decision explanations?"
     - Security: "How confident are you in our security controls?"

3. **Open-Ended Feedback:**
   - "What would increase your trust in [pillar]?"
   - "What concerns do you have about [pillar]?"

### Survey Fatigue Mitigation

1. **Quarterly Core:** Full survey, 20-30 minutes (acceptable for CAB members)
2. **Monthly Pulse:** Rotating questions, 2-5 minutes only
3. **Opt-In/Opt-Out:** Allow customers to skip specific surveys if needed
4. **Personalization:** Only send relevant surveys (e.g., AI users get AI-focused surveys)
5. **Incentivization:** For annual survey, consider offering transparency report preview or framework insights

---

## Reporting and Action Frequency

### Quarterly Reporting (Aligned with Surveys)

**Timing:** Within 2 weeks of survey close

**Reports Generated:**
1. **Customer-Specific Report:** Individual CTS and pillar breakdown sent to each customer
2. **Aggregate Report:** Overall CTS trends (anonymized) for internal use
3. **CAB Report:** Detailed analysis for CAB workshop discussion
4. **Executive Summary:** High-level trends for leadership

**Actions Triggered:**
- CTS < 80: Immediate customer success outreach
- CTS < 70: Escalation to executive sponsor, dedicated trust remediation plan
- Pillar score < 75: Focused improvement initiative for that pillar
- Trend declining: Proactive intervention before score drops further

### Monthly Pulse Reporting

**Timing:** Within 1 week of pulse survey close

**Reports Generated:**
- **Trend Dashboard:** Quick view of pulse trends
- **Alert Triggers:** Automated alerts if pulse score drops >10 points
- **Customer Success Actions:** Light touch for concerning trends

---

## Implementation Phased Approach

### Phase 1 (Months 1-3): Foundation
- **Start with:** Quarterly CAB survey only
- **Purpose:** Establish baseline, validate methodology
- **Frequency:** One survey in Month 3
- **Sample:** CAB members (8 customers)

### Phase 2 (Months 4-6): Expansion
- **Add:** Quarterly enterprise survey
- **Add:** Monthly pulse survey (pilot with 20% of customers)
- **Frequency:** Quarterly for all, monthly for pilot group
- **Refinement:** Adjust questions based on Phase 1 feedback

### Phase 3 (Months 7-9): Optimization
- **Expand:** Monthly pulse to all active AI users
- **Add:** Event-triggered surveys (as needed)
- **Frequency:** Full multi-tier approach
- **Automation:** Automated survey distribution and scoring

### Phase 4 (Month 12): Annual Survey
- **Conduct:** First annual comprehensive survey
- **Benchmark:** Establish year-over-year baseline
- **Planning:** Inform Framework v2.0 based on annual insights

---

## Key Considerations

### 1. Survey Fatigue Management

**Risk:** Too frequent surveys reduce response rates and quality

**Mitigation:**
- Tiered approach: Different frequencies for different customers
- Rotating questions: Monthly pulse rotates pillar focus
- Opt-out options: Allow customers to skip specific surveys
- Value communication: Show how survey feedback drives improvements

### 2. Response Rate vs. Frequency Trade-off

**Challenge:** More frequent surveys = lower response rates

**Solution:**
- **Quarterly core:** Highest frequency for comprehensive survey (acceptable burden)
- **Monthly pulse:** Very lightweight (2-5 min) to maintain response rates
- **Event-triggered:** Only when necessary, higher response expected due to relevance

### 3. Statistical Validity

**Quarterly Core Survey:**
- **CAB:** 100% response rate required (small sample, advisory role)
- **Enterprise:** 60%+ response rate for statistical validity
- **Minimum sample:** 40% response rate acceptable for trends

**Monthly Pulse:**
- **Lower threshold:** 25% response rate acceptable (trend indicator, not primary metric)
- **Trend focus:** Emphasis on directionality, not absolute precision

### 4. Actionability

**Principle:** Survey frequency should match action frequency

- **Quarterly surveys** → Quarterly CAB workshops → Quarterly framework review
- **Monthly pulses** → Monthly customer success check-ins → Monthly trend monitoring
- **Event surveys** → Immediate incident response → Immediate remediation

### 5. Customer Segmentation

**Different frequencies for different segments:**

| Customer Segment | Quarterly Core | Monthly Pulse | Event-Triggered |
|-----------------|----------------|---------------|-----------------|
| **CAB Members** | ✅ Required | ❌ Optional | ✅ Yes |
| **Enterprise AI Users** | ✅ Yes | ✅ Yes | ✅ Yes |
| **Enterprise Non-AI** | ✅ Yes (baseline) | ❌ No | ✅ Yes |
| **Mid-Market** | ⚠️ Optional | ❌ No | ⚠️ As needed |

---

## Recommended Final Answer

**For the Interview:**

**"I recommend a multi-tier survey approach:**

**1. Quarterly Core Survey (Primary Metric):**
- Comprehensive survey of CAB and enterprise AI customers
- 20-30 minutes covering all 5 trust pillars
- Provides 4 data points per year for trend analysis
- Aligns with quarterly business cycles and CAB workshop schedule
- This is our primary CTS metric

**2. Monthly Pulse Survey (Early Signals):**
- Lightweight 2-5 minute survey for active AI users
- Rotating pillar focus (one question per month)
- Early detection of trust trends
- Weighted at 30% in combined CTS calculation

**3. Event-Triggered Surveys (Rapid Response):**
- Deployed within 48 hours of trust-impacting events
- Focused on specific concern
- Enables immediate response and remediation

**4. Annual Comprehensive Survey (Baseline):**
- Deep dive for year-over-year benchmarking
- All enterprise customers, not just AI users
- Informs framework evolution

**Rationale:** Quarterly balances frequency with customer burden for enterprise B2B relationships. Monthly pulses catch trends early without fatigue. Event surveys enable rapid response. Annual survey establishes benchmarks.

**CTS Calculation:** Quarterly scores weighted 70%, monthly pulse average weighted 30%, with quarterly being the primary metric we report on."

---

## Summary

**Recommended Survey Frequency:**
- **Primary (Quarterly):** Comprehensive survey every 3 months - this is the main CTS metric
- **Supporting (Monthly):** Lightweight pulse surveys for early signal detection
- **Event-Driven:** As-needed surveys triggered by trust-impacting events
- **Annual:** Comprehensive benchmarking survey once per year

**Key Principle:** Survey frequency should balance measurement needs with customer burden, ensuring response rates remain high while catching trust trends early enough to act on them.

---

*This strategy provides comprehensive trust measurement while maintaining high response rates and actionable insights.*

