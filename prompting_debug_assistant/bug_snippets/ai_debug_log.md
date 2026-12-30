## Bug 1 – bug1.py
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Off-by-one error in the `for` loop. `range(len(items) - n, len(items) - 1)` stops before index `len(items) - 1`, so the last item in the list is excluded.
**Suggested Fix**: Change the loop upper bound to `len(items)`: `for i in range(len(items) - n, len(items)):`.
**Alternative Fixes Tested**: Using Python list slicing `return items[-n:]`. This is shorter and works for `n > 0` (also handles `n == len(items)`), though it still needs the `if n <= 0: return []` guard.
**Result**: Both fixes work as expected. `get_last_n_items([10, 20, 30, 40, 50], 3)` now returns `[30, 40, 50]`.

## Bug 2 – bug2.js
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Runtime `TypeError` when accessing `users[i].profile.email` on a user whose `profile` is `null` or `undefined` (such as Sara and Murad).
**Suggested Fix**: Use optional chaining (`users[i]?.profile?.email`) and check that the email exists before calling `.trim().toLowerCase()`.
**Alternative Fixes Tested**: Explicit `if (users[i] && users[i].profile && users[i].profile.email)` guard inside the loop. Works identically and also supports older JavaScript environments.
**Result**: Fix works as expected. Output is `["ali@example.com"]` with no crash.

## Bug 3 – bug3.c
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Syntax error on `sum += arr[i]` — missing terminating semicolon (`;`) prevents the C program from compiling.
**Suggested Fix**: Add a semicolon at the end of the statement: `sum += arr[i];`.
**Alternative Fixes Tested**: None (syntax error has one direct fix).
**Result**: Fix works as expected. Compiles cleanly with `gcc` and outputs `Sum: 108`.

## Bug 4 – bug4.py
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Misuse of `list.sort()`. In Python, `.sort()` modifies the list in place and returns `None`, so slicing `sorted_scores[:3]` raises `TypeError: 'NoneType' object is not subscriptable`.
**Suggested Fix**: Use the built-in `sorted()` function instead: `sorted_scores = sorted(scores, reverse=True)`.
**Alternative Fixes Tested**: Calling `scores.sort(reverse=True)` on its own line and then returning `scores[:3]`. This avoids allocating an extra list copy.
**Result**: Both fixes work as expected. Output is `Top 3: [100, 95, 88]`.

## Bug 5 – bug5.js
**Prompt Used**: "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis**: Logical error in the `if` condition. Using `=` (assignment) instead of `===` (strict equality) overwrites `couponCode` with `"SAVE20"`, which is truthy, so every customer receives the 20% discount.
**Suggested Fix**: Replace `=` with `===`: `if (couponCode === "SAVE20")`.
**Alternative Fixes Tested**: Placing the literal on the left (`if ("SAVE20" === couponCode)`) to prevent accidental assignment in the future. Works identically.
**Result**: Fix works as expected. `calculateFinalPrice(100, false, "")` returns `100`, and `calculateFinalPrice(100, true, "NONE")` returns `90`.
