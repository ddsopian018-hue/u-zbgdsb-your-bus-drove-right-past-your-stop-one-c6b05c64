"""The Soup-Brake Defence: the bus explains itself in one sentence."""

import os

EXCUSE = (
    "I saw you waving, honest, but the woman in seat 3B had just balanced "
    "a brim-full bowl of noodle soup on her knees, and I know exactly "
    "what my brakes do to soup."
)


def main() -> None:
    # Gate guard: one sentence, within the 1-280 character limit.
    assert 1 <= len(EXCUSE) <= 280
    assert EXCUSE.count(".") == 1 and EXCUSE.endswith(".")
    output_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(output_dir, exist_ok=True)
    with open(os.path.join(output_dir, "entry.txt"), "w", encoding="utf-8") as f:
        f.write(EXCUSE)


if __name__ == "__main__":
    main()
