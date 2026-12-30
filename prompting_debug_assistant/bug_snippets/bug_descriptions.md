## Bug 1 – bug1.py
**Intended Behavior**: Return the last `n` items of a list in their original order.
**Issue Type**: Off-by-one / loop logic error.
**Notes**: The `range()` upper bound uses `len(items) - 1`, which excludes the final element of the list. It should stop at `len(items)`.

## Bug 2 – bug2.js
**Intended Behavior**: Extract, trim, and lowercase the email address of every user in the array, skipping users with missing profiles or emails.
**Issue Type**: Runtime exception (`TypeError`).
**Notes**: Accessing `users[i].profile.email` directly throws a `TypeError` when `profile` is `null` or `undefined`.

## Bug 3 – bug3.c
**Intended Behavior**: Compute and print the sum of all integers in an array.
**Issue Type**: Syntax error.
**Notes**: Missing semicolon at the end of `sum += arr[i]` prevents the program from compiling.

## Bug 4 – bug4.py
**Intended Behavior**: Convert a list of numeric strings into integers, sort them from highest to lowest, and return the top 3 scores.
**Issue Type**: Misuse of data types or libraries.
**Notes**: `list.sort()` modifies the list in place and returns `None`, so slicing `sorted_scores[:3]` raises a `TypeError: 'NoneType' object is not subscriptable`. It should use `sorted(scores, reverse=True)`.

## Bug 5 – bug5.js
**Intended Behavior**: Apply a 10% discount for members and an additional 20% discount only when `couponCode` is `"SAVE20"`.
**Issue Type**: Logical error.
**Notes**: The condition uses the assignment operator `=` instead of `===`, which overwrites `couponCode` with `"SAVE20"` and always evaluates to truthy.
