# Pi + NVIDIA NIM setup

This project can use Pi as its coding-agent host and NVIDIA-hosted NIM endpoints as
one selectable model provider. Keep provider configuration local to the developer
machine; commit agent instructions, not credentials.

## 1. Install and start Pi

Install Pi using the current instructions at https://pi.dev/ and start it from the
repository root. Confirm the installed Pi version supports project agents and the
subagent workflow you intend to use.

Project agent definitions belong in:

```text
.pi/
  agents/
    marketing-strategist.md
    copywriter.md
    frontend-engineer.md
    library-researcher.md
    design-reviewer.md
    qa-engineer.md
```

Pi's standard project-agent directory is `.pi/agents/` (not `pi/agents/`).
The repository-level `AGENTS.md` provides shared project guidance.

## 2. Get NVIDIA API access

1. Sign in to the NVIDIA API Catalog at https://build.nvidia.com/.
2. Create an API key from the account/API-key settings.
3. Review the catalog and select a model currently marked as a free hosted endpoint.
4. Check the model's current context limit, output limit, tool-calling support, rate
   limits, and availability before configuring it.

NVIDIA's hosted API base URL is:

```text
https://integrate.api.nvidia.com/v1
```

The chat-completions endpoint is OpenAI-compatible. Free access is for development
and prototyping and is subject to NVIDIA's current model availability and usage
limits. Do not assume all catalog models are free, that a free tier is unlimited,
or that today's model list and quotas will remain unchanged.

## 3. Keep the key out of the repository

Set an environment variable in your shell or private local environment:

```bash
# macOS / Linux
export NVIDIA_API_KEY="your-key"

# PowerShell (current session)
$env:NVIDIA_API_KEY = "your-key"
```

Do not commit `.env` files containing real credentials. Do not expose this key through
a `VITE_*` variable: browser-side variables are bundled into client assets.

## 4. Configure Pi's local model catalog

Pi supports compatible endpoints through its user-level model configuration, normally
`~/.pi/agent/models.json`. Consult the installed Pi version's model-configuration
documentation for the exact schema.

The provider entry should use these values:

- Provider name: NVIDIA NIM
- Base URL: `https://integrate.api.nvidia.com/v1`
- API implementation: `openai-completions`
- API key: environment reference `$NVIDIA_API_KEY`
- Model ID: the exact ID shown for the selected model in the NVIDIA API Catalog
- Model context and output limits: values verified from that model's current catalog
  entry or documentation

Do not copy a model ID from an old example and assume it is still available or free.
Do not invent context limits. Add only models you have verified.

A minimal shape (replace every angle-bracket placeholder with verified values) is:

```json
{
  "providers": {
    "nvidia-nim": {
      "name": "NVIDIA NIM",
      "baseUrl": "https://integrate.api.nvidia.com/v1",
      "api": "openai-completions",
      "apiKey": "$NVIDIA_API_KEY",
      "models": [
        {
          "id": "<exact-current-catalog-model-id>",
          "name": "<model display name>",
          "reasoning": false,
          "input": ["text"],
          "cost": {
            "input": 0,
            "output": 0,
            "cacheRead": 0,
            "cacheWrite": 0
          },
          "contextWindow":  <verified-context-window>,
          "maxTokens": <verified-output-limit>
        }
      ]
    }
  }
}
```

The zero cost values above are Pi model-catalog metadata for a model being used within
a confirmed free allowance; they are not a billing guarantee. If the selected endpoint
is paid, has overage pricing, or its free status is uncertain, configure accurate cost
metadata or leave it out according to the installed Pi schema.

After configuring, restart Pi and confirm the model appears in `/model`. Make a small
test request. If Pi reports an unsupported parameter, role, or tool-call format, check
the provider compatibility options supported by the installed Pi version and the
selected NVIDIA model. Do not build a custom provider extension unless the standard
OpenAI-compatible configuration is insufficient.

## 5. Assign models by task

Start with one verified NIM model for all agents. Then benchmark candidate models on
the same small tasks:

- Copywriting: clarity, originality, audience fit, and factual restraint.
- Code changes: React correctness, ability to follow repository conventions, and
  successful build output.
- Review: useful defect detection with low false-positive rates.
- Research: source quality, recency, and accurate package/license details.

Only pin a model in an agent's YAML frontmatter after testing it. Otherwise omit the
`model` field so the agent inherits the active Pi model. This makes model switching
easy and avoids stale model IDs in committed files.

## 6. Safe operating practices

- Treat project agent files as trusted repository instructions; review changes to them.
- Keep the parent Pi session's tool allowlist as restrictive as practical.
- Use read-only tools for research and review agents.
- Give write-capable tools only to agents that need to implement changes.
- Require human approval before adding dependencies, changing build tooling, or
  introducing analytics, tracking, forms, external APIs, or data collection.
- Never send customer data, private credentials, or unpublished sensitive material
  to hosted inference endpoints unless the project owner has explicitly approved it.
- Recheck NVIDIA's current free-tier terms and limits before relying on NIM in a
  recurring workflow.

## References

- Pi documentation: https://docs.pi.dev/
- Pi custom providers: https://docs.pi.dev/latest/custom-provider
- Pi sub-agent package/docs: https://pi.dev/packages/pi-sub-agent
- NVIDIA API Catalog: https://build.nvidia.com/
- NVIDIA NIM LLM API reference: https://docs.api.nvidia.com/nim/reference/llm-apis
- NVIDIA NIM product FAQ: https://docs.api.nvidia.com/nim/docs/product
