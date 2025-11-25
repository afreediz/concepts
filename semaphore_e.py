import threading
import time

sem = threading.Semaphore(3)

def worker(n):
    print(f'Thread {n} waiting')
    with sem:
        print(f'Thread {n} entereed')
        time.sleep(2)
    print(f'Thread {n} released')

threads = [threading.Thread(target=worker, args=(i,)) for i in range(10)]

for t in threads:
    t.start()

for t in threads:
    t.join()