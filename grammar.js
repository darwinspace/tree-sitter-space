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
      $.data_class_definition,
      $.class_definition,
      $.interface_definition,
      $.value_definition
    ),
    _statement: $ => choice(
      $._definition,
      $.call_expression
    ),
    block: $ => seq(
      "{",
      repeat($._statement),
      "}"
    ),
    data_class_definition: $ => seq(
      "data",
      "class",
      $.identifier,
      "(",
      ")",
      optional($.block)
    ),
    class_definition: $ => seq(
      "class",
      $.identifier,
      $.block
    ),
    interface_definition: $ => seq(
      "interface",
      $.identifier,
      $.block
    ),
    function_definition: $ => seq(
      "function",
      $.identifier,
      "(",
      ")",
      $.block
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
    string: $ => /"[^"]*"/,
    call_expression: $ => seq(
      $.identifier,
      "(",
      optional(
        seq(
          $.expression,
          repeat(seq(",", $.expression))
        )
      ),
      ")"
    )
  }
});