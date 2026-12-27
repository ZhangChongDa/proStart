# 5 WHY Root Cause Analysis Standard for AI Coding Agents

> Version: 1.4
> Date: 2026-10-22 16:17 CST
> Purpose: provide a repeatable root-cause method that a less capable coding model can execute without mistaking symptoms, logs, safety gates, or downstream effects for root causes

## Environment Adaptation & Fast Bug Mode (Add-on)
1. **LangSmith Conditional Rule**: LangSmith inspection in Section 2 is mandatory **only when** the suspected bug crosses a model-to-host boundary AND the repository has LangSmith credentials configured (e.g., `LANGCHAIN_API_KEY`). Otherwise, use the project's available logs, failing tests, and request traces, and explicitly mark any unobservable model internals as `[UNVERIFIED]`.
2. **Fast Bug Mode (for isolated unit/UI/interview bugs)**: When handling a self-contained reproducible bug (not a multi-step Agent/research pipeline incident), compress the output to 5 tight blocks:
   - `1) Symptom & RED Repro Command`
   - `2) Plain-Language Causal Flowchart (Mermaid or text arrows)`
   - `3) Trigger vs. Systemic Root Cause (with PROVEN/HYPOTHESIS labels)`
   - `4) Minimal Diff Fix & Counterfactual Check (why it won't weaken safety gates)`
   - `5) GREEN Regression Verification + New Negative Fixture Added`


## 1. Core Principle

`5 WHY` is the name of the method, not a requirement to stop at exactly five questions.

Continue until all of the following are true:

1. the causal chain explains the complete observed behavior;
2. every link is supported by evidence;
3. the final cause identifies a controllable design, contract, state, data, prompt or process defect;
4. fixing that cause prevents the incident without weakening required safety gates;
5. counterexamples have been checked;
6. the necessity, order and evidence requirements of the workflow itself have
   been audited against the user's objective, independently of whether each
   component follows the current implementation.

Use up to ten WHY levels when necessary. Stop earlier only when the root cause is genuinely established.

## 2. Required Inputs

Before writing WHY #1, collect:

- the user's exact action sequence, including retries, cancellations and UI selections;
- the exact visible failure;
- server logs and timestamps;
- model traces, prompts, tool calls and tool results;
- LangSmith traces whenever the suspected boundary is between model behavior and host code;
- persisted workflow, request, Artifact and lifecycle state;
- relevant code from entry point through the failure boundary;
- expected behavior from the current business contract;
- the authority and rationale for each disputed workflow rule, default,
  prerequisite and stopping condition; existing code and passing tests describe
  implementation, not independent proof that the rule serves the user;
- known concurrent requests or previous turns that may affect state.

Never collapse two user requests into one. Build a timeline first.

### Mandatory LangSmith boundary rule

When the reported behavior may have been caused by an interaction between a
model and application code, LangSmith inspection is mandatory before writing a
root-cause conclusion. The agent must actively query LangSmith using the
repository's development configuration in `.env.development` (including its
`LANGCHAIN_API_KEY`, `LANGCHAIN_ENDPOINT`, and `LANGCHAIN_PROJECT` values),
without waiting for the user to provide a Run ID. The agent must discover the
project/session and correlate candidate Runs using the supplied session ID,
workspace ID, request ID, timestamps, tags, metadata, or distinctive request
text. Credentials must never be printed, committed, copied into analysis
artifacts, or exposed in the response.

The analysis must read the relevant Run/Trace and record, when available:

- trace/run identity, session/request identity and timestamps;
- complete system, developer, user, history, tool-description and repair/replan inputs;
- model provider, model, temperature or sampling metadata when exposed;
- raw model output, parsed output, validation diagnostics and retry/repair output;
- tool name, arguments, tool result and the host code branch that consumed it;
- callback, metadata and parent/child run relationships needed to correlate the trace with server logs.

If the repository development credentials are unavailable, invalid, or the
LangSmith query fails, record that operational failure explicitly and do not
silently continue as though the Trace had been checked. If the relevant
LangSmith trace cannot be located or is incomplete, mark the
model-to-code causal links as `HYPOTHESIS` or `UNVERIFIED`, state exactly which
evidence is missing, and stop short of claiming that the root cause is proven.
Do not replace a missing Trace with assumptions based only on the final Provider
prompt, a screenshot, or a source-code branch. A code-only explanation may be
listed as a candidate investigation path, but it is not a completed Five WHY
root-cause analysis for this boundary.

## 3. Step-by-Step Method

### Step 1: State one observable problem

Use a user-visible and falsifiable statement.

Good:

```text
When the user asked to edit the immediately preceding generated image,
the system displayed a product selector instead of editing that image.
```

Bad:

```text
The image system is broken.
The model misunderstood.
```

### Step 2: Build the event timeline

Write events in order and assign identities where possible:

```text
request A -> model sample A1 -> tool A -> persisted state A
request B -> model sample B1 -> repair B2 -> tool B -> UI event B
```

Include cancelled and overlapping work. Do not infer causality merely because two events appear near each other.

### Step 3: Separate the execution layers

For AI workflows, analyze at least these layers independently:

| Layer | Questions |
| --- | --- |
| User/UI | What did the user submit, select, cancel or see? |
| Request/transport | Which request/session/workflow identity carried the action? |
| Context/prompt | What exact System, user, history and Artifact facts did the model receive? |
| Model | What did the first sample propose or omit? |
| Repair/replan | Was another model sample invoked, and what new instruction did it receive? |
| Tool/compiler | Which tool and operation were proposed, accepted or rejected? |
| Runtime/state | Which checkpoint, lifecycle and revision were persisted? |
| Provider/side effect | Was a real external call made, and how many times? |
| Projection/UI | How did internal state become the visible result? |

Do not use `the AI` as a single component when several layers participated.

### Step 3A: Audit the workflow before accepting its steps as correct

Run this forward audit alongside the backward WHY chain. Do not assume that
searching, extracting, planning, reviewing or retrying is necessary merely
because it appears in the current pipeline.

| Question | Required evidence |
| --- | --- |
| What user outcome does this step serve? | Exact requirement and the information or state it still lacks |
| Is the step needed now? | Current usable inputs; explain why supplied facts or retained observations cannot already serve that outcome |
| Is it the right next step? | Compare reuse, discovery, source extraction, another source, bounded drafting, confirmation and stopping |
| What does success prove? | Observed content and identity, separately from availability, truth, semantic support and task completion |
| What does rejection protect? | An independently justified business, authorization, evidence, ownership or execution invariant |
| Is the restriction necessary and proportionate? | Legitimate work it rejects, a less restrictive alternative, and the actual failure it prevents |
| Can the whole sequence finish? | Required actions, resource owners, save/review/handoff reserves, feasible continuation and a truthful terminal state |

Distinguish at least three judgments for each boundary:

1. **Implementation conformance:** did the code follow its present rule?
2. **Rule validity:** is that rule justified by the user contract and necessary
   protections? Record the authority; a comment, earlier agent conclusion or
   self-referential test is not sufficient by itself.
3. **Workflow adequacy:** does that rule, in combination with the preceding and
   following steps, permit legitimate progress toward the requested result?

A rejection may conform perfectly to code while its rule or recovery design is
defective. Conversely, an inconvenient rejection can be necessary. Classify
these separately; do not label it a correct safety response until the protected
invariant and its relevance to this exact proposal have been demonstrated.
Changing an unjustified implementation restriction need not weaken an accepted
invariant. Preserve the invariant; do not silently change an approved business
contract while investigating its implementation.

For research, write a requirement-to-evidence-to-action table before concluding
that more search or more extraction is the solution:

```text
requirement / proposed claim
  -> supplied facts and retained text that actually apply
  -> missing subject, model, market, date, scope or supporting detail
  -> why reuse, search, extract, qualify or stop is appropriate
  -> exact observation that would satisfy this part of the request
```

Read the returned content, not just the number of results or the tool name.
Five results about one brand do not cover two other competitors or a different
market. A search excerpt can support a narrowly attributed observation without
proving a broader product claim. Extraction can reveal important qualifications
but does not establish truth, official ownership or model correspondence.
Whether a separate page read is necessary depends on the actual claim,
available content and approved evidence policy, not a universal assumption that
all snippets are useless or every extract is verified. If the current policy is
stricter, audit and identify it explicitly; do not bypass it silently.

### Step 3B: Audit the origin and compatibility of numerical limits

For every consequential number, record:

```text
quantity and unit -> scope (result batch / model call / tool / leg / whole task)
  -> setter, default, environment override and caller
  -> rationale and authority (platform hard limit / application policy /
     test simulation / measured latency / unvalidated historical choice)
  -> effective value and observation method
  -> downstream consumers, deductions and compatibility
```

Do not convert a configured local soft budget into a Serverless hard limit, a
batch of results into a search-call allowance, or an admission reserve into a
measured execution time. Trace platform configuration and the actual deployed
environment separately. A configured deployment limit does not establish a
platform-wide maximum. Explain deductions with a time origin; an upper bound
such as `60s - 5s = at most 55s` is not an observed remaining-time measurement.
If historical evidence does not explain why a constant is 60 rather than 180,
say that its exact numerical justification is unverified.

Audit both sides of an incompatibility. Neither a short worker budget nor a
long admission reserve is automatically correct. A longer leg may remove one
block while leaving evidence acquisition, output capacity or review incomplete.

### Step 4: Write WHY #1 from the visible effect

WHY #1 must answer the immediate mechanism that produced the visible problem.

For every answer, add:

```text
Evidence:
Implementation conformance:
Rule validity and authority:
Workflow adequacy:
What should have happened instead?
```

If the mechanism and its rule are justified, continue to ask why it received
that input. A safety gate correctly rejecting an invalid plan is usually not
the root cause. A plan being invalid under current code does not independently
prove that the plan should be forbidden under the user's task.

### Step 5: Validate every causal link

For each `A caused B`, classify confidence:

- `PROVEN`: direct code/log/trace/state evidence;
- `SUPPORTED`: multiple consistent pieces of evidence, but one link is indirect;
- `HYPOTHESIS`: plausible and requires another check.

Do not present a hypothesis as a root cause. Inspect the next code boundary or request additional evidence.

### Step 6: Ask whether the current component behaved correctly

At each WHY level choose one:

1. The component definitely behaved correctly. Continue upstream to the invalid input or authority.
2. The component definitely behaved incorrectly. Explain the violated contract and continue to why that defect existed or was reachable.
3. It is uncertain. Gather evidence before proceeding.

Apply Step 3A before choosing: conformance to the current schema is not enough
to establish business correctness. This prevents both blaming a justified gate
and automatically defending an overrestrictive gate.

### Step 7: Analyze model flow and code flow together

Always produce both:

```text
Model flow:
what the model saw -> what it inferred -> what it called

Code flow:
what the host injected -> what contract validated -> what state/tool/UI changed
```

Prompts are runtime code. A high-priority incorrect prompt can be a code defect even when the model follows it perfectly.

For any model-to-code incident, cite the LangSmith Run/Trace at the first
model boundary and at every repair/replan boundary. Compare the trace with the
server log rather than assuming that adjacent log lines represent the same
model sample or request.

### Step 8: Find the first divergence and the amplifiers

Identify separately:

- `trigger`: the first point where actual behavior diverged from expected behavior;
- `amplifier`: a later defect that converted or worsened the initial error;
- `safety response`: correct protection that prevented a worse side effect;
- `visible projection`: the final UI symptom.

One incident may have multiple necessary causes. Do not force all evidence into one simplistic root cause.

### Step 9: Run the counterfactual test

For each proposed fix, ask:

```text
If only this defect were fixed, would the exact incident be impossible?
Would a closely related path still fail?
Would the fix weaken authorization, evidence, idempotency or safety?
Which outcome did the counterfactual actually prove: admission, dispatch,
new evidence, durable content, independent review, or final user delivery?
```

Classify the fix:

- root-cause correction;
- amplifier correction;
- defense in depth;
- workaround.

Do not describe defense in depth as the primary root-cause fix.
When a fix removes only one blocker, state that explicitly. Do not claim that
removing a scheduling failure proves the requested report would be completed.

### Step 10: Stop at a controllable systemic cause

Acceptable final causes include:

- authority placed in the wrong layer;
- two different concepts represented by one flag;
- missing typed contract or state transition;
- stale or incorrectly scoped context;
- prompt priority contradicting the business contract;
- missing idempotency, ownership or revision boundary;
- tests that covered components but not production reachability.

Do not stop at:

- a variable had the wrong value;
- the model selected the wrong tool;
- an exception occurred;
- a safety gate rejected the request;
- the Provider failed;
- the user clicked twice.

Ask why that state was possible and why the system did not handle it correctly.

### Mandatory user-facing flowchart rule (2026-10-21)

For user-facing 5 WHY explanations, lead with a plain-language causal flowchart
in the user's communication language. Use Mermaid where supported, otherwise
use text arrows. Tables and prose supplement the chart; they do not replace it.
Explain phase names first: a foreground request is server work performed during
the current chat request, not necessarily browser code; a background continuation
is separately scheduled server work for the same task.

Show the observed failure, successive WHY answers and the controllable defect.
Separate independent branches. Label unverified links and code-default examples;
do not present them as measured runtime facts. Do not force exactly five boxes
or collapse separate causes into a false linear story. Add a distinct proposed
correction flow and state whether it is implemented or only recommended. Keep
node labels short; link detailed evidence after the chart.

## 4. Mandatory Output Template

```markdown
## Problem

Exact observable failure and expected behavior.

## Timeline

Ordered requests, model samples, tools, state transitions and UI events.

## Workflow Validity Audit

Requirement -> available evidence -> missing evidence -> justified next action.
For disputed rules, separate implementation conformance, rule authority and
end-to-end adequacy. Record alternatives and legitimate-work counterexamples.

## Limit Provenance

Each consequential number's unit, owner, scope, authority, default/override,
effective observation, deductions and compatibility; mark missing evidence.

## WHY Chain

### WHY #1: Why did the visible failure occur?
- Answer:
- Evidence:
- Component behavior: correct / defective / uncertain
- Rule authority and workflow adequacy:
- Correct behavior:

### WHY #2: Why did WHY #1's condition exist?
...

Continue until the root cause is proven, up to WHY #10.

## Model Flow

Exact context -> model decision -> tool proposal.

## Code and State Flow

Entry -> context composer -> validator/repair -> tool/compiler -> persistence -> UI.

## Root Cause

Trigger, amplifiers, correct safety responses and systemic cause.

## Counterfactual Validation

For each proposed fix, state whether fixing it alone prevents the exact incident and related incidents.

## Best Solution

Smallest complete change that corrects ownership and contracts without weakening safety.

## Verification

Regression case, counterexamples, zero-side-effect checks and runtime evidence.
```

## 4A. Mandatory anomaly-to-cause audit (P0 lesson learned, 2026-10-22)

An unexpected observation is an investigation obligation, not a completed
explanation. Never leave premature drafting, truncation, empty content,
repeated acquisition, rejected saves or misleading completion as timeline facts
without a causal disposition. This rule applies to every intermediate boundary,
including anomalies that appear to have been recovered.

For each anomaly, maintain a row containing:

```text
Expected vs actual -> first divergent input/output -> producer and consumer
  -> WHY chain with evidence grades -> rule validity
  -> actual recovery input/output -> useful progress and downstream result
  -> counterfactual boundary -> owner, test and unresolved evidence
```

Mandatory requirements:

1. Inspect the actual first model input AND every repair/replan input before
   attributing a decision to the model. Check conflicting instruction scopes;
   prompt presence alone does not prove effective stage control. Do not claim
   to observe the model's private decision process.
2. Test whether recovery exists before asserting it is absent. Distinguish
   rejection, retry permission, dispatch, different useful content, durable
   saved work, independent review and final delivery. A successful next tool
   proposal does not prove the original defect was cured.
3. Compare actual returned content. Acquisition receipt identity, source URL,
   content hash, relevance and semantic support are distinct. Repeated Search
   is not failed Extract; successful Extract is not verified research. A quota
   exhausted flag cannot establish that retained evidence is unusable.
4. Inspect every rejection's FIRST failing field and independent later
   violations. Separate a justified invariant from an avoidable implementation
   burden or unhelpful diagnostics. Never weaken provenance to make a save pass.
5. Distinguish connection completion, task lifecycle, tool-panel projection and
   independent status polling. Source branches are not measured browser events;
   missing Network timing and incident SHA remain explicitly unknown.
6. Separate the first-leg stopping trigger from whole-task failure. A local
   correction must state which downstream blockers remain, rather than claiming
   one cause or one passing component explains the complete incident.
7. Reopen a causal edge when a counterexample contradicts it. Correct earlier
   documents explicitly, preserve the history of the correction, and prohibit
   reusing the superseded conclusion as a premise.
8. Each repair proceeds from an old-code failing production-consumer regression
   to its smallest correction, focused tests, downstream/ordinary controls and
   an owned local commit. Provider tests require both cumulative and per-test
   authorization; an absent paid test must not be described as runtime PASS.

9. Loop and no-progress detectors must consume actual persisted progress.
   Repeated tool names are not proof of stalled work when distinct required
   groups are being saved. Test beyond the old stopping threshold so one
   repaired boundary cannot hide the next failing boundary.

An audit is incomplete while any user-raised anomaly has neither a supported
causal disposition nor a named missing-evidence action. Do not invent exactly
five answers to hide that gap. The model/Host boundary still requires the
LangSmith evidence specified in section 2.

Incident lesson: the Doscher report audit initially confused new receipt IDs
with changed body text and described recovery too broadly. Actual subsequent
calls corrected tool selection but repeated retained material. The cure is
field/content-level and recovery-to-outcome verification, not simply collecting
more Run IDs or adding more prohibitions to a prompt.

## 5. Prohibited Analysis Patterns

### 5.1 Do not stop at the error code

Wrong:

```text
The operation failed because IMAGE_OPERATION_SEMANTIC_CONFLICT was returned.
```

Required follow-up:

- Was returning the conflict correct?
- Which proposal conflicted with which user evidence?
- Why was that proposal produced?
- Why did the workflow project a recoverable conflict as terminal failure?

### 5.2 Do not blame the model without inspecting its inputs

Before saying the model misunderstood, inspect:

- complete System Prompt;
- current user message;
- summaries and history;
- tool descriptions;
- Artifact and workflow context;
- repair/replan prompts;
- output Schema and validation response.

If the model followed an incorrect high-priority instruction, the primary defect is the host contract.

For incidents at the model/host boundary, this inspection is incomplete until
the corresponding LangSmith Run/Trace has been read. If no Trace is available,
the only valid conclusion is that the cause remains unproven; do not write
“the model misunderstood” or infer the missing prompt from downstream output.

### 5.3 Do not analyze code while ignoring model behavior

Changing deterministic code may hide a weak or contradictory Prompt. Record both flows and determine where semantic authority belongs.

### 5.4 Do not analyze the model while ignoring state

Correct semantic understanding cannot recover a hidden Artifact revision, cancelled request boundary or missing ownership receipt. Models must not invent authoritative state.

### 5.5 Do not confuse repair with a tool

`repair`, `replan` or `retry` may be another model sample rather than an executable tool. Record:

- who initiated it;
- what messages were added or changed;
- whether identity and budget were preserved;
- which tools remained exposed;
- whether the repair changed semantic intent.

### 5.6 Do not use keyword fixes for semantic failures

Adding more words, regexes or language-specific phrases usually enlarges the failure surface. Prefer typed state plus model semantic understanding, followed by deterministic validation.

### 5.7 Do not weaken a correct safety gate

If a compiler correctly blocks unsupported claims, stale revisions or unauthorized assets, fix the invalid upstream proposal or state. Do not remove the gate to make the test pass.

### 5.8 Do not ignore multiple user requests

Cancellation followed by a new request differs from editing the previous result. Assign each request its own identity and analyze cross-request contamination explicitly.

### 5.9 Do not propose several fixes without classifying them

For every change state whether it fixes:

- the trigger;
- an amplifier;
- a missing safety boundary;
- observability only;
- or a symptom/workaround.

### 5.10 Do not claim success from component tests alone

Verify the production composer, actual Prompt, selected tool, compiler result, side-effect count, persisted state and visible UI outcome.

### 5.11 Do not use the implementation as its own business justification

Wrong: `The plan check rejected the query, so the query was inappropriate.`

Required: establish which user requirement or independently justified invariant
the query violates. A harmless query refinement and a stale task identity are
different problems, even if current code reports the same error. Inspect both
the rule and its recovery cost before classifying the rejection.

### 5.12 Do not stop the investigation at the most visible downstream blocker

A background timeout may explain why continuation made no progress without
explaining why the foreground gathered irrelevant or incomplete evidence.
Reopen the upstream decisions and distinguish the necessary causal branches.
Do not call every upstream omission a proven design defect, either: test the
claimed violation against the user's task and actual inputs.

## 6. Lesson Learned from the Image Edit Incident

### Lesson 1: An ordinary noun is not typed state

The word `image` or `图片` does not prove an upload exists or is required. Transport middleware must report actual attachments, not infer intent from vocabulary.

### Lesson 2: UI mode is capability, not semantic intent

Create Image mode may support create, edit and variation. A UI label must not become a hard-coded operation.

### Lesson 3: Repair must preserve the original semantic choice

A repair prompt may enforce structure but cannot replace the user's requested operation. `Call an Image workflow tool` is different from `Call generate_image`.

### Lesson 4: Discoverability and authorization are different

The model needs to know that a recent Artifact exists to interpret `this image`. The server still owns exact target, revision, ownership and execution authorization.

### Lesson 5: Correct isolation must not remove necessary state

Removing old Prompt authority prevents contamination. Hiding all recent Artifact existence prevents legitimate continuation. Preserve the minimum typed fact, not the old instruction.

### Lesson 6: The first failing component may not cause the visible symptom directly

The attachment detector caused a no-tool response. The repair contract converted that response into a new-create call. The Offering resolver then correctly displayed the product selector. A complete WHY chain must distinguish all three.

## 6A. Lessons Learned from the Research Continuation Audit (2026-10-21)

### Lesson 1: Analyze the research decision, not only the research receipt

One Braun query returned five results, including other Braun models. That is a
discovery batch for part of a task, not proof of complete competitor or Russian
consumer research. Read the evidence and map it to each requirement before
deciding whether to refine the search or read a page. A plan to search is not a
search attempt; an application rejection is not a provider returning no results.

### Lesson 2: Search and extraction are capabilities, not truth labels

The examined adapter used Tavily Search with raw content disabled and a
separate Tavily Extract-backed read tool. That separation is a valid API design,
but does not prove the agent selected the right sources or actually read them.
Supplied brand facts and clearly scoped creative proposals do not automatically
need external search. External model-specific claims need relevant supporting
text and source checks; reading an unrelated page cannot satisfy that need.

### Lesson 3: Exact query equality is an implementation choice

Adding `DNS` to the planned Russian query caused a pre-dispatch refusal. This
proves how the gate works, not why the refinement is wrong for the user's task.
Audit gap identity, ownership, scope, attempt accounting and safe replanning
separately from the literal query text. A justified invariant may have a more
workable implementation; a proposed replacement still needs negative controls.

### Lesson 4: Time budgets need provenance and a shared feasibility contract

The examined code used a local 60-second soft leg budget, a 5-second settlement
deduction and an 80-second Main admission policy. These are application choices,
not proof that the platform permits only 60 seconds or the model takes 80
seconds. Trace each choice's origin, distinguish defaults from observed runtime
values, and test that the proposed next leg can actually admit its next work.

### Lesson 5: Scheduling ability does not establish progress or completion

An accepted delivery, a started worker, an admitted model call, newly acquired
evidence, saved chapters and a reviewed report are different outcomes. Repeating
an infeasible leg cannot fix its prerequisites. Fixing only its time budget
cannot prove the remaining research and final delivery will succeed.

### Lesson 6: Root-cause analysis itself needs a correction record

When an earlier analysis treated code conformance as rule validity, record the
original claim, new evidence, corrected classification and remaining unknowns.
Retain valid observations; narrow overbroad conclusions instead of silently
rewriting history or declaring a newly found blocker the sole root cause.

## 7. Completion Checklist

- [ ] User-facing WHY and proposed correction shown as plain-language flowcharts
- [ ] Phase names explained and unverified diagram links labeled
- [ ] Exact user-visible problem stated
- [ ] All user requests and cancellations placed on a timeline
- [ ] Model samples distinguished from tool calls
- [ ] Repair/replan identified as prompt/sample or tool
- [ ] Full model input inspected
- [ ] LangSmith Run/Trace read for every model-to-code boundary
- [ ] LangSmith Trace identity correlated with session/request/server-log identity
- [ ] Missing Trace evidence explicitly recorded; no unproven root cause presented as fact
- [ ] Code path traced from entry to UI
- [ ] Persisted state and identities checked
- [ ] Each causal link marked proven, supported or hypothesis
- [ ] Workflow necessity, sequencing and requirement-to-evidence mapping audited
- [ ] Code conformance distinguished from rule validity and workflow adequacy
- [ ] Disputed gates justified by independent invariants, with legitimate-work counterexamples
- [ ] Search, extraction, source relevance and claim support assessed separately
- [ ] Numerical limits traced to scope, setter, overrides, rationale and actual runtime evidence
- [ ] Default deductions and theoretical upper bounds distinguished from measured values
- [ ] Correct safety behavior distinguished from defects
- [ ] Trigger, amplifiers and projection identified
- [ ] Counterfactual test run for every proposed fix
- [ ] Root cause is controllable and systemic
- [ ] Fix does not weaken permission, evidence, revision or idempotency gates
- [ ] Regression and counterexample tests defined
- [ ] Runtime evidence required before production completion is stated
