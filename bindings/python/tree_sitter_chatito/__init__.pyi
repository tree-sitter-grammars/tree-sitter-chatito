from typing import Final
from typing_extensions import CapsuleType

HIGHLIGHTS_QUERY: Final[str]
TAGS_QUERY: Final[str]
CHATETTE_HIGHLIGHTS_QUERY: Final[str]
CHATETTE_TAGS_QUERY: Final[str]

def language_chatito() -> CapsuleType: ...
def language_chatl() -> CapsuleType: ...
def language_chatette() -> CapsuleType: ...
