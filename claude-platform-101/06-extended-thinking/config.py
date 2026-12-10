"""Shared configuration for the extended thinking examples."""

import os
import sys

import anthropic
from dotenv import load_dotenv

# Load ANTHROPIC_API_KEY (and optional overrides) from .env.local next to this file.
load_dotenv(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env.local"))

# Default model: the most recent one when this project was written.
# The course lesson uses "claude-opus-5"; override it with CLAUDE_MODEL in .env.local.
MODEL = os.getenv("CLAUDE_MODEL", "claude-opus-5-5")

# Thinking depth. It goes inside output_config, not inside the thinking block.
EFFORT_LEVELS = ("low", "medium", "high", "xhigh", "max")
EFFORT = os.getenv("CLAUDE_EFFORT", "high")

if not os.getenv("ANTHROPIC_API_KEY"):
    sys.exit("Missing ANTHROPIC_API_KEY. Copy .env.example to .env.local and set your API key.")

if EFFORT not in EFFORT_LEVELS:
    sys.exit(f"Invalid CLAUDE_EFFORT '{EFFORT}'. Use one of: {', '.join(EFFORT_LEVELS)}.")

# The SDK reads the key from the ANTHROPIC_API_KEY environment variable.
client = anthropic.Anthropic()
