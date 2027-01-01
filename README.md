# tree-sitter-chatito

[![CI][ci]](https://github.com/tree-sitter-grammars/tree-sitter-chatito/actions/workflows/ci.yml)
[![discord][discord]](https://discord.gg/w7nTvsVJhm)
[![matrix][matrix]](https://matrix.to/#/#tree-sitter-chat:matrix.org)

A tree-sitter parser for Chatito, Chatl and Chatette files.

Use the `chatette` grammar (scope `source.chatette`) for `.chatette` templates.
Its queries live in `extensions/chatette/queries/`. The parser highlights unit
references, choices, variations, arguments, slot mappings and generation
modifiers. It does not resolve included files or check generation semantics.

## References

* [Chatette syntax](https://github.com/SimGus/Chatette/wiki/Syntax-specifications)
* [Chatito Spec](https://github.com/rodrigopivi/Chatito/blob/master/spec.md)
* [DSL specifications (chatl)](https://github.com/atlassistant/chatl#dsl-specifications)

## Editors

- [x] Neovim
- [ ] Helix
- [ ] Emacs
- [ ] Zed

[ci]: https://img.shields.io/github/actions/workflow/status/tree-sitter-grammars/tree-sitter-chatito/ci.yml?logo=github&label=CI
[discord]: https://img.shields.io/discord/1063097320771698699?logo=discord&label=discord
[matrix]: https://img.shields.io/matrix/tree-sitter-chat%3Amatrix.org?logo=matrix&label=matrix
