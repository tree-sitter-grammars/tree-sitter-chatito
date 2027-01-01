/**
 * @file Chatette grammar, based on the chatette branch
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl"/>

const CHATITO = require('../../grammar');

const identifier = /(?:[^\[\]\\\r\n#?$&/;]|\\[^\r\n])+/;

const unit = ($, name) => seq(
  optional('&'),
  alias(identifier, name),
  optional($.variation),
  optional($.parameter),
);

const declaration = ($, marker, name, body) => seq(
  marker, name, ']',
  optional($._space),
  optional($.arguments),
  $._line_end,
  body,
);

const body = ($, contents) => {
  const line = seq($._indent, optional($.probability), contents, optional($.comment));
  return seq(
    repeat($._line_end),
    line,
    repeat(seq($._eol, repeat($._line_end), line)),
  );
};

module.exports = grammar(CHATITO, {
  name: 'chatette',

  // After a line break the next line may extend the body or start a new unit.
  conflicts: $ => [[$.intent_body], [$.slot_body], [$.alias_body]],

  rules: {
    // The newline separates declarations; the last line may end at EOF.
    source: $ => seq(
      repeat(seq(optional($._item), $._eol)),
      optional(choice($._item, $._space)),
    ),

    _item: $ => choice($.definition, $.import, $.comment),

    import: $ => seq(
      choice(
        seq('import', $._space),
        seq('|', optional($._space)),
      ),
      // A path may contain spaces or single slashes, but not a trailing comment.
      alias(/(?:[^\s;/]|\/[^\s;/])(?:[ \t]*(?:[^\s;/]|\/[^\s;/]))*/, $.file),
      optional(choice($._space, $.comment)),
    ),

    intent_def: $ => declaration($, '%[', $._intent, $.intent_body),
    slot_def: $ => declaration($, '@[', $._slot, $.slot_body),
    alias_def: $ => declaration($, '~[', $._alias, $.alias_body),

    intent_ref: $ => seq('%[', $._intent, optional($.random), ']'),
    slot_ref: $ => seq('@[', $._slot, optional($.random), ']'),
    alias_ref: $ => seq('~[', $._alias, optional($.random), ']'),

    _intent: $ => unit($, $.intent),
    _slot: $ => unit($, $.slot),
    _alias: $ => unit($, $.alias),

    variation: _ => seq('#', field('id', identifier)),
    parameter: _ => seq('$', field('value', identifier)),
    placeholder: _ => seq('$', /[\p{L}\p{N}_]+/),

    arguments: ($, original) => choice(
      original,
      seq('(', optional($._space), $.number, optional($._space), ')'),
    ),

    argument: $ => seq(
      field('key', choice($.string, alias(/[a-zA-Z_]+/, $.string))),
      optional($._space),
      field('eq', $._eq),
      optional($._space),
      field('value', choice($.string, $.number)),
    ),

    intent_body: $ => body($, $._rule),
    alias_body: $ => body($, $._rule),
    slot_body: $ => body($, seq(
      repeat1(choice($._part, alias(/[?/]/, $.word))),
      optional($.mapping),
    )),

    mapping: $ => seq('=', $._rule),

    _rule: $ => repeat1(choice($._part, alias(/[?=/]/, $.word))),

    _part: $ => choice(
      $.intent_ref,
      $.slot_ref,
      $.alias_ref,
      $.choice,
      $.placeholder,
      $.escape,
      $.word,
      $._space,
    ),

    // Braces and slashes are the pre-1.6 spelling of a choice.
    choice: $ => choice(
      seq('[', optional('&'), $._alternatives, optional($.random), ']'),
      seq('{', $._legacy_alternatives, '}'),
    ),

    _alternatives: $ => seq($._alternative, repeat(seq('|', $._alternative))),
    _alternative: $ => repeat1(choice($._part, alias(/[=/]/, $.word))),
    _legacy_alternatives: $ => seq($._legacy_alternative, repeat(seq('/', $._legacy_alternative))),
    _legacy_alternative: $ => repeat1(choice($._part, alias(/[=?]/, $.word))),

    random: $ => seq(
      '?',
      optional('!'),
      optional(field('name', $.modifier_name)),
      optional(seq('/', $.number, optional('%'))),
    ),

    modifier_name: _ => token(prec(-1, identifier)),
    word: _ => token(prec(-1, choice(/[^\s\[\]{}\\|/;?=~@%$]+/, /[~@%]/))),
    escape: _ => token(/\\[^\r\n]/),
    comment: _ => token(/[ \t]*(?:\/\/|#|;)[^\r\n]*/),
    _line_end: $ => seq(optional($.comment), $._eol),
    // Keep a bare newline as a separate token for recovery at line boundaries.
    _eol: _ => choice(/\r?\n/, /[ \t]+\r?\n/),
    _indent: _ => /[ \t]+/,
    _space: _ => token(prec(-1, /[ \t]+/)),
  }
});
