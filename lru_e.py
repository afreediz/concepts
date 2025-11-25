from functools import lru_cache, wraps
import time

def record_time(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start_time = time.time()
        res = func(*args, **kwargs)
        end_time = time.time()
        diff = end_time - start_time

        print(f'execution delay : {diff:.3f}')
        return res
    
    return wrapper

@record_time
@lru_cache(maxsize=10)
def myfunc(age: int):
    time.sleep(0.5)
    print(age)
    return age

res = myfunc(21)
res2 = myfunc(21)

print(res, res2)