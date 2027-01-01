; Punctuation
[
  "%["
  "@["
  "~["
  "*["
  "["
  "]"
  "{"
  "}"
  "("
  ")"
] @punctuation.bracket

[
  eq: _
  ","
] @punctuation.delimiter

(choice
  ["|" "/"] @punctuation.delimiter)

(random "/" @punctuation.delimiter)

(mapping "=" @operator)

["%" "?" "#" "&" "$" "!"] @punctuation.special

; Units and modifiers
(intent) @module
(slot) @type
(alias) @embedded
(variation) @variable.member
(parameter) @variable.parameter
(placeholder) @variable.parameter
(modifier_name) @variable
(number) @number

(argument key: (string) @attribute)
(argument value: (string) @string)

; Imports and rule text
(import ["|" "import"] @keyword)
(file) @string.special
(word) @markup
(escape) @string.escape
(comment) @comment
