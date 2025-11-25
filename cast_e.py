from typing import Any, cast

def sample() -> str:
    # run time returning
    return 'hii'

res = cast(int, sample())

r = res * 2