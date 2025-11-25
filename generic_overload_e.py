from typing import Generic, TypeVar, List, overload

T = TypeVar('T')

def func(input: T) -> T:
    return input

res1 = func('hi')
res2 = func(1)

class Stack(Generic[T]):
    def __init__(self):
        self.items:List[T] = []

    @overload
    def get(self, item: int) -> T: ...

    @overload
    def get(self, item: List[int]) -> List[T]: ...

    def get(self, item):
        if isinstance(item, int):
            return self.items[item]
        elif isinstance(item, list):
            return self.items[:item]

    def push(self, item: T):
        self.items.append(item)

    def pop(self):
        self.items.pop()

string_stack = Stack[str]()
number_stack = Stack[int]()

number_stack.push(1)
string_stack.push('sa')

res = number_stack.get(2)
res = string_stack.get([2, 3])