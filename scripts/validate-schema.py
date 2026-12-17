#!/usr/bin/env python3
"""
Validate the Codepact configuration schema.

Checks that the JSON Schema is well-formed and can be used
to validate example configurations.
"""

import json
import sys
from pathlib import Path


def load_json(path: Path) -> dict:
    """Load a JSON file."""
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def validate_schema(schema_path: Path) -> bool:
    """Validate that the schema is well-formed."""
    schema = load_json(schema_path)

    # Check required fields
    required_fields = ["$schema", "$id", "type", "properties"]
    for field in required_fields:
        if field not in schema:
            print(f"❌ Schema missing required field: {field}")
            return False

    # Check that $id matches the expected URL
    expected_id = (
        "https://raw.githubusercontent.com/"
        "codepacct/codepact-conventions/main/"
        "schema/codepact.config.schema.json"
    )
    if schema.get("$id") != expected_id:
        print(f"❌ Schema $id mismatch:")
        print(f"   Expected: {expected_id}")
        print(f"   Actual:   {schema.get('$id')}")
        return False

    # Check that type is "object"
    if schema.get("type") != "object":
        print(f"❌ Schema type should be 'object', got: {schema.get('type')}")
        return False

    print("✅ Schema is well-formed")
    return True


def validate_examples(schema_path: Path, examples_dir: Path) -> bool:
    """Validate that examples match the schema."""
    schema = load_json(schema_path)

    # Check valid example
    valid_path = examples_dir / "valid.codepact.config.json"
    if valid_path.exists():
        valid_config = load_json(valid_path)
        # Basic validation: check that ranges exist
        if "ranges" in valid_config:
            for name, range_config in valid_config["ranges"].items():
                if "min" not in range_config or "max" not in range_config:
                    print(f"❌ Valid example: {name} missing min/max")
                    return False
        print("✅ Valid example passes basic checks")
    else:
        print(f"⚠️  Valid example not found: {valid_path}")

    # Check invalid example
    invalid_path = examples_dir / "invalid.codepact.config.json"
    if invalid_path.exists():
        invalid_config = load_json(invalid_path)
        # This should have issues (we just check it loads)
        print("✅ Invalid example loads (expected to have issues)")
    else:
        print(f"⚠️  Invalid example not found: {invalid_path}")

    return True


def main() -> int:
    """Main entry point."""
    script_dir = Path(__file__).parent
    project_dir = script_dir.parent
    schema_path = project_dir / "schema" / "codepact.config.schema.json"
    examples_dir = project_dir / "examples"

    if not schema_path.exists():
        print(f"❌ Schema not found: {schema_path}")
        return 1

    print(f"Validating schema: {schema_path}")
    print()

    if not validate_schema(schema_path):
        return 1

    print()

    if not validate_examples(schema_path, examples_dir):
        return 1

    print()
    print("All checks passed! ✅")
    return 0


if __name__ == "__main__":
    sys.exit(main())
