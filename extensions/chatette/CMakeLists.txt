get_directory_property(PARENT_DIRECTORY PARENT_DIRECTORY)

add_custom_command(OUTPUT "${CMAKE_CURRENT_SOURCE_DIR}/src/parser.c"
                   DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/src/grammar.json"
                   COMMAND "${TREE_SITTER_CLI}" generate extensions/chatette/src/grammar.json
                            --output extensions/chatette/src --abi=${TREE_SITTER_ABI_VERSION}
                   WORKING_DIRECTORY "${PARENT_DIRECTORY}"
                   COMMENT "Generating parser.c")

add_library(tree-sitter-chatette src/parser.c)
target_include_directories(tree-sitter-chatette PRIVATE src)

target_compile_definitions(tree-sitter-chatette PRIVATE
                           $<$<BOOL:${TREE_SITTER_REUSE_ALLOCATOR}>:TREE_SITTER_REUSE_ALLOCATOR>
                           $<$<CONFIG:Debug>:TREE_SITTER_DEBUG>)

set_target_properties(tree-sitter-chatette
                      PROPERTIES
                      C_STANDARD 11
                      POSITION_INDEPENDENT_CODE ON
                      SOVERSION "${TREE_SITTER_ABI_VERSION}.${PROJECT_VERSION_MAJOR}"
                      DEFINE_SYMBOL "")

configure_file("${PARENT_DIRECTORY}/bindings/c/tree-sitter-chatette.pc.in"
               "${CMAKE_CURRENT_BINARY_DIR}/tree-sitter-chatette.pc" @ONLY)

install(FILES "${PARENT_DIRECTORY}/bindings/c/tree_sitter/tree-sitter-chatette.h"
        DESTINATION "${CMAKE_INSTALL_INCLUDEDIR}/tree_sitter")
install(FILES "${CMAKE_CURRENT_BINARY_DIR}/tree-sitter-chatette.pc"
        DESTINATION "${CMAKE_INSTALL_LIBDIR}/pkgconfig")
install(TARGETS tree-sitter-chatette
        LIBRARY DESTINATION "${CMAKE_INSTALL_LIBDIR}")

file(GLOB QUERIES "${CMAKE_CURRENT_SOURCE_DIR}/queries/*.scm")
install(FILES ${QUERIES}
        DESTINATION "${CMAKE_INSTALL_DATADIR}/tree-sitter/queries/chatette")
