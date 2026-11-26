# High-Level Workflow of Oxc

## What Is Oxc?

Oxc is a set of tools for processing JavaScript and TypeScript code. It is not a single command that performs every task. It is a collection of components with different responsibilities, including parsing, semantic analysis, linting, formatting, transformation, and minification.

Developers can use only the components they need or combine several components into a pipeline for a build tool or a custom ecosystem.

## Workflow Overview

Source code begins as plain text files. Before analysis or transformation, the tools must convert the code into a structured representation that can be understood in terms of the language's syntax.

```text
Source files
    -> Parse syntax into an AST
    -> Perform semantic analysis when needed
    -> Apply Oxlint rules
    -> Generate diagnostics and suggested fixes

Oxfmt
    -> Produce formatted source

Transformer
    -> Generate target-specific JavaScript
    -> Minify the output
    -> Generate the final production code
```

This is a conceptual workflow. It does not mean that Oxlint automatically invokes Oxfmt, the Transformer, or the Minifier. Each component operates within its own pipeline according to its responsibility.

## 1. Discover Files and Load Configuration

Oxlint starts by determining which files to inspect and which rules to apply. It loads the effective configuration, which may combine ignore patterns, overrides, plugins, rule options, and settings from different configuration levels.

The lint result therefore depends on the tool version, target files, and effective configuration used in the current working directory.

## 2. Parser

The parser reads the source code and converts it into an Abstract Syntax Tree, or AST. The AST represents structures such as declarations, expressions, statements, and functions.

An AST allows tools to understand code structurally instead of relying only on text matching. It also preserves source locations so diagnostics can point to precise positions in the original file.

## 3. Semantic Analysis

When validation requires more context than the AST structure alone provides, semantic analysis adds information such as scopes, declarations, and references.

This context helps rules determine whether a variable belongs to a particular scope or whether a name refers to a specific declaration. Semantic analysis is not full type checking; it provides language meaning and contextual relationships without necessarily validating every value's type.

## 4. Oxlint and Rules

Each Oxlint rule performs a specific kind of check on the AST or semantic information in the pipeline.

Examples include rules for:

- Syntax or local semantics
- Invalid patterns or unused bindings
- Style or usage conventions
- Framework-specific context

Rules require different kinds of information. Some can inspect the AST directly, while others require scope or symbol tracking. Separating these responsibilities helps linting run efficiently and prevents every rule from repeating the same analysis.

## 5. Diagnostics and Fixes

When a problem is found, Oxlint creates a diagnostic that identifies the rule, severity, file, source position, and explanatory message. A rule may also provide a suggested fix or an automatic fix.

A fix should be reviewed before it is applied because code changes may affect the behavior of the program.

## 6. Oxfmt

Oxfmt formats source code consistently by managing indentation, spacing, line breaks, and other stylistic details. It improves readability and reduces formatting differences between developers.

Formatting is separate from linting. Running Oxlint does not necessarily format the files automatically.

## 7. Transformer and Minifier

During a production build, code may need to pass through a transformation pipeline for a specific runtime target. A transformer converts syntax or language features into a compatible representation. A minifier then removes unnecessary content and restructures code to reduce output size.

These stages belong to the build pipeline; they are not the primary responsibilities of Oxlint or Oxfmt.

## Key Takeaways

- Oxc is a tool ecosystem, not a single command.
- The parser converts source text into an AST.
- The AST helps tools understand code structure.
- Semantic analysis adds scope, symbol, and reference context.
- Oxlint is a linting layer that applies rules and generates diagnostics.
- Oxfmt formats source code.
- The Transformer and Minifier operate in the build and production pipeline.
- Running Oxlint does not automatically invoke every Oxc component.

Understanding this workflow makes it easier to identify whether a problem belongs to parsing, rule configuration, semantic context, formatting, or the build pipeline. It also helps set realistic expectations for what each component can do.
