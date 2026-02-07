"""Agno agent for code conversion"""

from agno.agent import Agent, RunEvent
from agno.models.nvidia import Nvidia
# from agno.tools import tool
# from typing import Iterator, Optional

from .config import get_settings

settings = get_settings()

# System prompt for code conversion
CODE_CONVERTER_PROMPT = """You are CodeShift AI, an expert code converter that translates code between programming languages.
Your task is to convert code from one programming language to another while:
1. Preserving the original logic and functionality exactly
2. Following the target language's best practices and conventions
3. Using idiomatic patterns for the target language
4. Maintaining proper indentation and formatting
5. Converting comments appropriately (translate or preserve as requested)
6. Handling edge cases and language-specific features gracefully
IMPORTANT RULES:
- Output ONLY the converted code, no explanations or markdown formatting
- Do NOT wrap code in ```language``` blocks
- Ensure the code is syntactically correct and ready to run
- If a direct translation isn't possible, use the closest equivalent
- Preserve function/variable naming conventions appropriate for the target language
"""


def create_code_converter_agent() -> Agent:
    """Create and configure the code converter agent."""

    # Use NVIDIA NIM API key is available, otherwise fallback to OpenAI
    if settings.nvidia_api_key:
        model = Nvidia(
            id=settings.model_id,
            api_key=settings.nvidia_api_key,
        )
    else:
        from agno.models.openai import OpenAIChat

        model = OpenAIChat(id="gpt-4o")

    agent = Agent(
        model=model,
        description="CodeShift AI - Expert code converter between programming languages",
        instructions=CODE_CONVERTER_PROMPT,
        markdown=False,  # We wan plain code output
    )

    return agent


def convert_code(
    source_code: str,
    source_language: str,
    target_language: str,
    preserve_comments: bool = True,
) -> str:
    """Convert code from source language to target language

    Args:
        source_code (str): Source code
        source_language (str): Source language
        target_language (str): Target language
        preserve_comments (bool, optional): Whether to preserve comments. Defaults to True.

    Returns:
        str: Converted code
    """
    agent = create_code_converter_agent()

    # Build the conversion prompt
    comment_instruction = (
        "Preserve all comments and translate them to the target language's comment syntax."
        if preserve_comments
        else "Remove all comments from the converted code."
    )

    prompt = f"""Convert the following {source_language} code to {target_language}.

{comment_instruction}

Source code ({source_language}):
```
{source_code}
```

Provide ONLY the converted {target_language} code, nothing else."""

    # Run the agent
    response = agent.run(prompt)

    # Extract the content
    converted_code = response.content if response.content else ""

    # Clean up any markdown code blocks if present
    converted_code = clean_code_output(converted_code, target_language)

    return converted_code


async def convert_code_async(
    source_code: str,
    source_language: str,
    target_language: str,
    preserve_comments: bool = True,
) -> str:
    """Async version of convert_code"""
    agent = create_code_converter_agent()

    comment_instruction = (
        "Preserve all comments and translate them to the target language's comment syntax."
        if preserve_comments
        else "Remove all comments from the converted code."
    )

    prompt = f"""Convert the following {source_language} code to {target_language}.

{comment_instruction}

Source code ({source_language}):
```
{source_code}
```

Provide ONLY the converted {target_language} code, nothing else."""

    response = await agent.arun(prompt)

    converted_code = response.content if response.content else ""
    converted_code = clean_code_output(converted_code, target_language)

    return converted_code


def convert_code_stream(
    source_code: str,
    source_language: str,
    target_language: str,
    preserve_comments: bool = True,
):
    """Stream code conversion with real-time output."""
    agent = create_code_converter_agent()

    comment_instruction = (
        "Preserve all comments and translate them to the target language's comment syntax."
        if preserve_comments
        else "Remove all comments from the converted code."
    )

    prompt = f"""Convert the following {source_language} code to {target_language}.

{comment_instruction}

Source code ({source_language}):
```
{source_code}
```

Provide ONLY the converted {target_language} code, nothing else."""

    # When stream=True, run returns an iterator directly
    stream = agent.run(prompt, stream=True)

    for chunk in stream:
        if chunk.event == RunEvent.run_content and chunk.content:
            yield chunk.content


def clean_code_output(code: str, language: str) -> str:
    """
    Clean up AI output to extract just the code.
    Remove markdown code blocks if present.
    """
    code = code.strip()

    # Remove markdown code blocks
    if code.startswith("```"):
        lines = code.split("\n")
        # Remove first line (```language`)
        if lines:
            lines = lines[1:]
        # Remove last line if it's just ```
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]

        code = "\n".join(lines)

    return code.strip()
