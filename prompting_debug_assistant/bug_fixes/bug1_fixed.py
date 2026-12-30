#!/usr/bin/python3
def get_last_n_items(items, n):
    """Return the last n items of a list."""
    if n <= 0:
        return []

    result = []
    # Fixed: loop upper bound changed from len(items) - 1 to len(items)
    for i in range(max(0, len(items) - n), len(items)):
        result.append(items[i])
    return result


numbers = [10, 20, 30, 40, 50]
print(get_last_n_items(numbers, 3))
print(get_last_n_items(numbers, 5))
print(get_last_n_items(numbers, 0))
