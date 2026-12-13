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
      $.expression
    ),
    block: $ => seq(
      "{",
      repeat($._statement),
      "}"
    ),
    type: $ => choice(
      seq(
        $.identifier,
        "<",
        seq($.type, repeat(seq(",", $.type))),
        ">"
      ),
      $.identifier
    ),
    parameter_list: $ => seq(
      "(",
      optional(
        seq($.value, repeat(seq(",", $.value)))
      ),
      ")"
    ),
    data_class_definition: $ => seq(
      "data",
      "class",
      $.identifier,
      $.parameter_list,
      optional($.block)
    ),
    class_definition: $ => seq(
      "class",
      $.identifier,
      optional($.parameter_list),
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
      $.parameter_list,
      $.block
    ),
    value_target: $ => choice(
      $.identifier,
      seq(
        "{",
        $.identifier,
        repeat(seq(",", $.identifier)),
        "}"
      )
    ),
    value: $ => choice(
      $.value_definition,
      $.value_declaration
    ),
    value_declaration: $ => seq(
      "value",
      $.value_target,
      optional(seq(":", $.type))
    ),
    value_definition: $ => seq(
      $.value_declaration,
      "=",
      $.expression
    ),
    expression: $ => choice(
      $.literal_expression,
      $.call_expression
    ),
    literal_expression: $ => choice(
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