from typing import Callable

def my_decor(func: Callable):
    def my_innter_func(*args, **kwargs):
        print('my func from inner', func.__name__)
        res = func(*args, **kwargs)
        print('res from func ', res)

    return my_innter_func

@my_decor
def my_func(age: int):
    print('age is ', age)
    return age + 10

# decoded = my_decor(my_func)
# decoded(22)

my_func(22)