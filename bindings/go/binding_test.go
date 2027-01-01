package tree_sitter_chatito_test

import (
	"testing"

	tree_sitter_chatito "github.com/tree-sitter-grammars/tree-sitter-chatito/bindings/go"
	tree_sitter "github.com/tree-sitter/go-tree-sitter"
)

func TestCanLoadChatitoGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_chatito.LanguageChatito())
	if language == nil {
		t.Errorf("Error loading chatito grammar")
	}
}

func TestCanLoadChatlGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_chatito.LanguageChatl())
	if language == nil {
		t.Errorf("Error loading chatl grammar")
	}
}

func TestCanParseChatette(t *testing.T) {
	parser := tree_sitter.NewParser()
	defer parser.Close()
	language := tree_sitter.NewLanguage(tree_sitter_chatito.LanguageChatette())
	if err := parser.SetLanguage(language); err != nil {
		t.Fatal(err)
	}
	tree := parser.Parse([]byte("%[book](3)\n\t[fly|go] @[city]"), nil)
	defer tree.Close()
	if tree.RootNode().HasError() {
		t.Error(tree.RootNode().ToSexp())
	}
}
