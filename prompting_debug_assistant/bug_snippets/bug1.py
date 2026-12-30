#!/usr/bin/python3
def get_last_n_items(items, n):
    """Return the last n items of a list."""
    if n <= 0:
        return []

    result = []
    # Bug: stops one index too early and misses the very last item
    for i in range(len(items) - n, len(items) - 1):
        result.append(items[i])
    return result


numbers = [10, 20, 30, 40, 50]
print(get_last_n_items(numbers, 3))
