from __future__ import annotations

# annotations enabled self referencing without breaking by treating class as string in imports
# enable lazy evaluation
# __annotations__ == {
#     'next': 'Node | None'
# }
class Node:
    def __init__(self, nex: Node) -> None: 
        self.next = nex

from functools import partial

# * denote all param after i should be kword param
def f(a, b, c, d, *, e):
    ...

def s(a, b, c, d):
    print(a, b, c, d)

g = partial(s, 1, 2)
# same as :
# def g(d):
#     return s(1, 2, 3, d)

g(3, 4)
