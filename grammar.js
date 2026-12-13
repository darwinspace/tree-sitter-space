/**
 * @file Space parser
 * @author Darwin Delgado <darwindp@outlook.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "space",
  rules: {
    source_file: $ => repeat($.entity),
    entity: $ => choice(
      $.include,
      $.namespace,
      $.definition,
    ),
    include: $ => seq("include", $.qualified_identifier),
    namespace: $ => seq("namespace", $.qualified_identifier),
    qualified_identifier: $ => seq($.identifier, repeat(seq(".", $.identifier))),
    identifier: $ => /[a-zA-Z_][a-zA-Z0-9_]*/,
    definition: $ => choice(
      $.function_definition,
      $.data_class_definition,
      $.class_definition,
      $.closed_class_definition,
      $.interface_definition,
      $.value_definition
    ),
    statement: $ => choice(
      $.definition,
      $.expression,
      $.assignment_statement,
      $.return_statement
    ),
    assignment_statement: $ => seq(
      $.identifier,
      "=",
      $.expression
    ),
    return_statement: $ => seq(
      "return",
      $.expression
    ),
    block: $ => seq(
      "{",
      repeat($.statement),
      "}"
    ),
    type: $ => seq(
      $.identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      )
    ),
    parameter_list: $ => seq(
      "(",
      optional(
        seq($.value, repeat(seq(",", $.value)))
      ),
      ")"
    ),
    inheritance_list: $ => seq($.type, repeat(seq(",", $.type))),
    constructor_definition: $ => seq(
      "constructor",
      $.parameter_list,
      $.block
    ),
    destructor_definition: $ => seq(
      "destructor",
      $.parameter_list,
      $.block
    ),
    class_body: $ => seq(
      "{",
      repeat(choice(
        $.value,
        $.constructor_definition,
        $.destructor_definition,
        $.function_definition
      )),
      "}"
    ),
    class_definition: $ => seq(
      "class",
      $.identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      ),
      optional($.parameter_list),
      optional(seq(":", $.inheritance_list)),
      optional($.class_body)
    ),
    closed_class_body: $ => seq(
      "{",
      repeat(choice(
        $.value,
        $.constructor_definition,
        $.destructor_definition,
        $._function
      )),
      "}"
    ),
    closed_class_definition: $ => seq(
      "closed",
      "class",
      $.identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      ),
      optional($.parameter_list),
      optional(seq(":", $.inheritance_list)),
      optional($.closed_class_body)
    ),
    data_class_body: $ => seq(
      "{",
      repeat(choice(
        $.value_definition,
        $.constructor_definition,
        $.destructor_definition,
        $.function_definition
      )),
      "}"
    ),
    data_class_definition: $ => seq(
      "data",
      "class",
      $.identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      ),
      $.parameter_list,
      optional(seq(":", $.inheritance_list)),
      optional($.data_class_body)
    ),
    interface_body: $ => seq(
      "{",
      repeat(choice(
        $.value,
        $._function
      )),
      "}"
    ),
    interface_definition: $ => seq(
      optional("closed"),
      "interface",
      $.identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      ),
      optional(seq(":", $.inheritance_list)),
      optional($.interface_body)
    ),
    _function: $ => choice(
      $.function_definition,
      $.function_declaration
    ),
    function_declaration: $ => seq(
      "function",
      $.identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      ),
      $.parameter_list,
      optional(seq(":", $.type))
    ),
    function_definition: $ => seq(
      $.function_declaration,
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
      $.qualified_identifier,
      $.literal_expression,
      $.call_expression
    ),
    literal_expression: $ => choice(
      $.number,
      $.string,
      $.boolean,
      $.null,
      $.default
    ),
    number: $ => /[0-9]+/,
    string: $ => /"[^"]*"/,
    boolean: $ => choice("true", "false"),
    null: $ => "null",
    default: $ => "default",
    call_expression: $ => seq(
      $.qualified_identifier,
      optional(
        seq(
          "<",
          seq($.type, repeat(seq(",", $.type))),
          ">"
        )
      ),
      choice(
          seq(
            "(",
            optional(seq($.expression, repeat(seq(",", $.expression)))),
            ")",
            optional($.block)
          ),
          $.block
        )
    )
  }
});

// main<>() or buildList<> {}