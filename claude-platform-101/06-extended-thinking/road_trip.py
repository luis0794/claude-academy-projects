"""Lesson example: an agent loop with a fake weather tool and adaptive thinking.

Claude plans a road trip out of San Francisco with two stops, weighing
weather and drive time. That trade-off is where thinking earns its place.
"""

import random

from config import EFFORT, MODEL, client

weather_tool = {
    "name": "get_weather",
    "description": "Get the current weather for a city.",
    "input_schema": {
        "type": "object",
        "properties": {
            "city": {"type": "string", "description": "City name"},
        },
        "required": ["city"],
    },
}

messages = [
    {
        "role": "user",
        "content": "Plan a road trip out of San Francisco with two stops, "
        "weighing weather and drive time.",
    }
]

while True:
    response = client.messages.create(
        model=MODEL,
        max_tokens=16000,
        # Adaptive thinking: Claude decides when and how much to think.
        # "summarized" returns a summary of the reasoning in the response.
        thinking={"type": "adaptive", "display": "summarized"},
        # Thinking depth: low | medium | high (default) | xhigh | max
        output_config={"effort": EFFORT},
        tools=[weather_tool],
        messages=messages,
    )

    for block in response.content:
        if block.type == "thinking":
            print(f"\n[Thinking]\n{block.thinking}")
        elif block.type == "text":
            print(f"\n[Answer]\n{block.text}")

    print(f"\nStop reason: {response.stop_reason}")
    if response.stop_reason != "tool_use":
        break

    tool_results = []
    for block in response.content:
        if block.type == "tool_use":
            # Fake weather. A real app would call a weather service.
            result = f"{random.randint(55, 85)}F, {random.choice(['sunny', 'cloudy', 'foggy', 'rainy'])}"
            print(f"Tool call: {block.name} {block.input} -> {result}")
            tool_results.append(
                {"type": "tool_result", "tool_use_id": block.id, "content": result}
            )

    # Send Claude's response back unchanged, including the thinking blocks.
    messages.append({"role": "assistant", "content": response.content})
    messages.append({"role": "user", "content": tool_results})
