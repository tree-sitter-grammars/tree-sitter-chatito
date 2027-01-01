package tree_sitter_chatito

// #cgo CPPFLAGS: -I../../extensions/chatette/src
// #cgo CFLAGS: -std=c11 -fPIC
// #include "../../extensions/chatette/src/parser.c"
import "C"

import "unsafe"

// Get the tree-sitter Language for chatette.
func LanguageChatette() unsafe.Pointer {
	return unsafe.Pointer(C.tree_sitter_chatette())
}
