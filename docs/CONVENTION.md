# Error-Code Allocation Convention

## Overview

Codepact enforces a consistent error-code allocation convention for Soroban
smart contracts. Each contract has its own error-code range, and codes are
allocated contiguously within that range.

## Specification

### Range Assignment

Each contract error enum is assigned a 100-value range:

| Contract | Range | Example |
|----------|-------|---------|
| TokenError | 100–199 | 100, 101, 102, ... |
| VaultError | 200–299 | 200, 201, 202, ... |
| PoolError | 300–399 | 300, 301, 302, ... |

### Contiguous Allocation

Error codes within a range must be allocated contiguously:

```rust
// ✅ Good — contiguous
#[contracterror]
pub enum TokenError {
    AlreadyInitialized = 100,
    NotInitialized = 101,
    Unauthorized = 102,
}

// ❌ Bad — gap at 101
#[contracterror]
pub enum TokenError {
    AlreadyInitialized = 100,
    Unauthorized = 102,
}
```

### Range Boundaries

Error codes must not cross range boundaries:

```rust
// ❌ Bad — 200 belongs to VaultError's range
#[contracterror]
pub enum TokenError {
    AlreadyInitialized = 100,
    OutOfRange = 200,
}
```

### Duplicate Detection

Two variants in the same enum must not share an error code:

```rust
// ❌ Bad — duplicate code 100
#[contracterror]
pub enum TokenError {
    AlreadyInitialized = 100,
    NotInitialized = 100,
}
```

## Configuration

### File Format

```json
{
  "$schema": "https://raw.githubusercontent.com/codepacct/codepact-conventions/main/schema/codepact.config.schema.json",
  "ranges": {
    "TokenError": { "min": 100, "max": 199 },
    "VaultError": { "min": 200, "max": 299 }
  },
  "ignore": ["duplicate-ignore"],
  "strict": false
}
```

### Range Configuration

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `min` | integer | ✅ | Minimum allowed value |
| `max` | integer | ✅ | Maximum allowed value |
| `exclusive` | boolean | ❌ | Whether bounds are exclusive |

### Ignore Rules

| Rule ID | Severity | Description |
|---------|----------|-------------|
| `duplicate-code` | error | Two variants share an error code |
| `duplicate-ignore` | advice | Two ignored variants |
| `gapless-allocation` | warning | Gap in error-code sequence |
| `range-violation` | error | Code outside configured range |
| `unresolved-expression` | error | Cannot evaluate discriminant |
| `invalid-range-key` | error | Range key is not a valid identifier |
| `malformed-attribute` | error | Malformed `#[contracterror]` attribute |

## CLI Usage

### Validate a configuration

```bash
node bin/validate-config.js .codepact.config.json --strict
```

### Scan a directory

```bash
node bin/validate-config.js contracts/ --config .codepact.config.json
```

### Generate an initial config

```bash
node bin/validate-config.js contracts/ --init --start 100
```

### JSON output

```bash
node bin/validate-config.js contracts/ --json
```

## Examples

### Valid configuration

```json
{
  "ranges": {
    "TokenError": { "min": 100, "max": 199 },
    "VaultError": { "min": 200, "max": 299 }
  }
}
```

### Invalid configuration

```json
{
  "ranges": {
    "Token Error": { "min": 100, "max": 199 },
    "TokenError": { "min": 150, "max": 250 }
  }
}
```

Errors:
- `"Token Error"` is not a valid Rust identifier
- Ranges overlap (150–199 is in both ranges)
