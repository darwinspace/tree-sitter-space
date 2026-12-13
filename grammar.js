/**
 * @file Space Description
 * @author Darwin Delgado <darwindp@outlook.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "space",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => repeat($._definition),
    identifier: $ => /[a-zA-Z_][a-zA-Z0-9_]*/,
    _definition: $ => choice(
      $.function_definition,
      $.value_definition
    ),
    function_definition: $ => seq(
      "function",
      $.identifier,
      "(",
      ")",
    ),
    value_definition: $ => seq(
      "value",
      $.identifier,
      "=",
      $.expression
    ),
    expression: $ => choice(
      $.number,
      $.string
    ),
    number: $ => /[0-9]+/,
    string: $ => /"[^"]*"/
  }
});