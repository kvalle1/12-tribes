# Interview model calls go through OpenRouter

The Interview's scoring call (ADR-0009) goes through **OpenRouter's
OpenAI-compatible chat completions API**, using the `openai` SDK, instead of
straight to Anthropic. We want to be able to score with models from any vendor by
changing `INTERVIEW_MODEL`, without a code change. The default stays Claude Opus.
The loop, prompts, tool schema, and catalog validation are unchanged.

## Considered Options

- **OpenRouter's Anthropic-compatible endpoint.** A smaller diff (keep the
  Anthropic SDK, change the base URL), but its support for non-Anthropic models is
  documented inconsistently, which defeats the purpose.

## Consequences

- Participants' free-text answers now pass through OpenRouter as well as the model
  provider; its account-level logging and data-policy settings matter.
- Strict tool schemas are not guaranteed on every model. A missing, truncated, or
  malformed `score_answer` call throws rather than scoring a silent zero Turn, and
  `validateScorePayload` still bounds every delta (ADR-0003).
- Models may score differently. Compare results before changing the model for real
  participants.
