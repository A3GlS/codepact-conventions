/**
 * Codepact Conventions — error-code allocation convention validator.
 *
 * Validates that a Soroban workspace follows the error-code allocation
 * convention defined in the Codepact specification.
 */

// ─── Configuration Types ───────────────────────────────────────────────────

/** Error-code range configuration. */
export interface RangeConfig {
  /** Minimum allowed value. */
  min: number;
  /** Maximum allowed value. */
  max: number;
  /** Whether this range is exclusive. */
  exclusive?: boolean;
}

/** Full configuration for the validator. */
export interface Config {
  /** Per-enum error-code ranges. */
  ranges?: Record<string, RangeConfig>;
  /** Rules to ignore (by rule ID). */
  ignore?: string[];
  /** Whether to enforce strict mode. */
  strict?: boolean;
}

// ─── Finding Types ─────────────────────────────────────────────────────────

/** A single finding from the validator. */
export interface Finding {
  /** Rule identifier. */
  ruleId: string;
  /** Severity level. */
  severity: "error" | "warning" | "advice";
  /** Human-readable message. */
  message: string;
  /** Source file path. */
  file: string;
  /** Line number. */
  line: number;
  /** Column number. */
  column: number;
  /** Related enum name. */
  enumName?: string;
  /** Related variant name. */
  variantName?: string;
  /** The offending value. */
  value?: number;
  /** Additional context data. */
  data?: Record<string, unknown>;
}

/** Summary of validation results. */
export interface Summary {
  /** Total number of errors. */
  errors: number;
  /** Total number of warnings. */
  warnings: number;
  /** Total number of advice items. */
  advice: number;
  /** Total number of findings. */
  total: number;
}

// ─── CLI Types ─────────────────────────────────────────────────────────────

/** CLI options for the validator. */
export interface CLIOptions {
  /** Directory to scan. */
  directory: string;
  /** Path to the configuration file. */
  config?: string;
  /** Whether to output JSON. */
  json?: boolean;
  /** Whether to enforce strict mode. */
  strict?: boolean;
  /** Whether to generate an initial config. */
  init?: boolean;
  /** Starting value for generated ranges. */
  start?: number;
}

// ─── Public API ────────────────────────────────────────────────────────────

/**
 * Validate a configuration file against the schema.
 *
 * @param configPath - Path to the configuration file.
 * @returns Validation result with findings.
 */
export declare function validateConfigFile(configPath: string): {
  valid: boolean;
  findings: Finding[];
  config?: Config;
};

/**
 * Scan a directory for contract error enums and validate them.
 *
 * @param directory - Directory to scan.
 * @param config - Optional configuration.
 * @returns Validation result with findings.
 */
export declare function scanDirectory(
  directory: string,
  config?: Config,
): {
  enums: Array<{
    name: string;
    file: string;
    variants: Array<{ name: string; value: number }>;
  }>;
  findings: Finding[];
};

/**
 * Generate an initial configuration for a directory.
 *
 * @param directory - Directory to scan.
 * @param start - Starting value for generated ranges.
 * @returns Generated configuration.
 */
export declare function generateConfig(
  directory: string,
  start?: number,
): Config;

/**
 * Run the CLI validator.
 *
 * @param options - CLI options.
 * @returns Exit code (0 = success, 1 = findings, 2 = error).
 */
export declare function runCLI(options: CLIOptions): number;

/**
 * Validate a configuration object against the schema.
 *
 * @param config - Configuration to validate.
 * @throws {Error} If the configuration is invalid.
 */
export declare function validateConfig(
  config: unknown,
): asserts config is Config;

/** All known rule identifiers. */
export declare const KNOWN_RULES: readonly string[];

/** The JSON Schema for the configuration. */
export declare const SCHEMA: Record<string, unknown>;
