// swift-tools-version:5.6

import PackageDescription

let package = Package(
    name: "TreeSitterChatito",
    products: [
        .library(name: "TreeSitterChatito", targets: ["TreeSitterChatito", "TreeSitterChatl", "TreeSitterChatette"]),
    ],
    dependencies: [
        .package(url: "https://github.com/tree-sitter/swift-tree-sitter", from: "0.9.0"),
    ],
    targets: [
        .target(
            name: "TreeSitterChatito",
            dependencies: [],
            path: ".",
            sources: [
                "src/parser.c",
            ],
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift/chatito",
            cSettings: [.headerSearchPath("src")]
        ),
        .target(
            name: "TreeSitterChatl",
            dependencies: [],
            path: ".",
            sources: [
                "extensions/chatl/src/parser.c",
            ],
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift/chatl",
            cSettings: [.headerSearchPath("extensions/chatl/src")]
        ),
        .target(
            name: "TreeSitterChatette",
            dependencies: [],
            path: ".",
            sources: [
                "extensions/chatette/src/parser.c",
            ],
            resources: [
                .copy("extensions/chatette/queries")
            ],
            publicHeadersPath: "bindings/swift/chatette",
            cSettings: [.headerSearchPath("extensions/chatette/src")]
        ),
        .testTarget(
            name: "TreeSitterChatitoTests",
            dependencies: [
                .product(name: "SwiftTreeSitter", package: "swift-tree-sitter"),
                "TreeSitterChatito",
                "TreeSitterChatl",
                "TreeSitterChatette",
            ],
            path: "bindings/swift/TreeSitterChatitoTests"
        )
    ],
    cLanguageStandard: .c11
)
