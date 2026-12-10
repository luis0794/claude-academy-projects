"""Extra: run the same multi-step question at several effort levels.

Compares output tokens and latency so you can see what thinking costs
and when it pays off.

Usage:
    python effort_compare.py                      # low and high
    python effort_compare.py low medium high max  # any levels you want
"""

import sys
import time

from config import EFFORT_LEVELS, MODEL, client

QUESTION = (
    "A train leaves at 9:40 and travels 210 km at 84 km/h, then waits 25 minutes, "
    "then travels 96 km at 64 km/h. At what time does it arrive? "
    "Answer with the time and one line of justification."
)

levels = sys.argv[1:] or ["low", "high"]
invalid = [level for level in levels if level not in EFFORT_LEVELS]
if invalid:
    sys.exit(f"Invalid effort level(s): {', '.join(invalid)}. Use: {', '.join(EFFORT_LEVELS)}.")

for effort in levels:
    start = time.perf_counter()
    response = client.messages.create(
        model=MODEL,
        max_tokens=16000,
        thinking={"type": "adaptive", "display": "summarized"},
        output_config={"effort": effort},
        messages=[{"role": "user", "content": QUESTION}],
    )
    elapsed = time.perf_counter() - start

    thinking_blocks = [b for b in response.content if b.type == "thinking"]
    answer = "\n".join(b.text for b in response.content if b.type == "text")

    print(f"\n=== effort: {effort} ===")
    print(f"Thinking blocks: {len(thinking_blocks)}")
    print(f"Answer: {answer.strip()}")
    print(
        f"Output tokens: {response.usage.output_tokens} | "
        f"Latency: {elapsed:.1f}s | Stop reason: {response.stop_reason}"
    )
