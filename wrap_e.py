from functools import wraps

def decorr(func):

    @wraps(func)
    def wrapper(*args, **kwargs):
        print('Caling func with args ',*args)
        func(*args, **kwargs)

    return wrapper

@decorr
def myfunc(age: int):
    "sample"
    print(age)

myfunc(21)
print(myfunc.__name__, myfunc.__doc__)