# Debugging Reports

## Bug Report – bug1.py
- **File**: `bug_snippets/bug1.py` → `bug_fixes/bug1_fixed.py`
- **Summary**: Off-by-one error in the `for` loop caused the last element of the list to be omitted.
- **Root Cause**: The upper bound of `range()` was `len(items) - 1` instead of `len(items)`. Because `range()` is stop-exclusive, the final index was never visited.
- **Resolution**:
  - *AI Suggestion*: Change `range(len(items) - n, len(items) - 1)` to `range(len(items) - n, len(items))` (or use `items[-n:]`).
  - *Manual Edit*: Wrapped the start index in `max(0, len(items) - n)` so the function also handles `n > len(items)` without negative indexing wrapping around.
- **Before / After**:
  - Before: `for i in range(len(items) - n, len(items) - 1):`
  - After: `for i in range(max(0, len(items) - n), len(items)):`
- **Lesson Learned**: Always double-check exclusive vs. inclusive loop bounds and test edge cases such as `n == 0`, `n == len(items)`, and `n > len(items)`.

## Bug Report – bug2.js
- **File**: `bug_snippets/bug2.js` → `bug_fixes/bug2_fixed.js`
- **Summary**: Runtime `TypeError` when processing user objects with missing or `null` profiles.
- **Root Cause**: Direct chained access (`users[i].profile.email.trim()`) assumed every user object had a valid `profile` and `email` string.
- **Resolution**:
  - *AI Suggestion*: Use optional chaining (`users[i]?.profile?.email`) and guard before calling string methods.
  - *Manual Edit*: Added `typeof email === "string" && email.trim() !== ""` to safely ignore empty or non-string email values.
- **Before / After**:
  - Before: `const email = users[i].profile.email.trim().toLowerCase();`
  - After: `const email = users[i]?.profile?.email; if (typeof email === "string" && email.trim() !== "") { emails.push(email.trim().toLowerCase()); }`
- **Lesson Learned**: Never assume nested external data is always present; guard property access and validate types before chaining methods.

## Bug Report – bug3.c
- **File**: `bug_snippets/bug3.c` → `bug_fixes/bug3_fixed.c`
- **Summary**: Syntax error prevented the C program from compiling.
- **Root Cause**: Missing terminating semicolon (`;`) at the end of `sum += arr[i]` inside the `for` loop.
- **Resolution**:
  - *AI Suggestion*: Add the missing semicolon to make it `sum += arr[i];`.
  - *Manual Edit*: None.
- **Before / After**:
  - Before: `sum += arr[i]`
  - After: `sum += arr[i];`
- **Lesson Learned**: Compiler error messages usually pinpoint the line immediately following a missing semicolon; always check the previous statement when troubleshooting C syntax errors.

## Bug Report – bug4.py
- **File**: `bug_snippets/bug4.py` → `bug_fixes/bug4_fixed.py`
- **Summary**: `TypeError: 'NoneType' object is not subscriptable` when slicing the sorted score list.
- **Root Cause**: `list.sort()` sorts a list in place and returns `None`. Assigning its return value to `sorted_scores` caused `sorted_scores[:3]` to fail.
- **Resolution**:
  - *AI Suggestion*: Replace `scores.sort(reverse=True)` with `sorted(scores, reverse=True)` so a new sorted list is returned.
  - *Manual Edit*: None.
- **Before / After**:
  - Before: `sorted_scores = scores.sort(reverse=True)`
  - After: `sorted_scores = sorted(scores, reverse=True)`
- **Lesson Learned**: Know which Python methods mutate in place and return `None` (`list.sort`, `list.reverse`, `list.append`) versus built-ins that return a new object (`sorted`, `reversed`).

## Bug Report – bug5.js
- **File**: `bug_snippets/bug5.js` → `bug_fixes/bug5_fixed.js`
- **Summary**: Logical error caused the `"SAVE20"` coupon discount to be applied to every order regardless of input.
- **Root Cause**: The `if` condition used the assignment operator (`=`) instead of strict equality (`===`), overwriting `couponCode` with `"SAVE20"` and always evaluating to truthy.
- **Resolution**:
  - *AI Suggestion*: Replace `if (couponCode = "SAVE20")` with `if (couponCode === "SAVE20")`.
  - *Manual Edit*: Added a third test case (`calculateFinalPrice(100, true, "SAVE20")`) to verify both the positive and negative discount paths.
- **Before / After**:
  - Before: `if (couponCode = "SAVE20") {`
  - After: `if (couponCode === "SAVE20") {`
- **Lesson Learned**: Use strict equality (`===`) by default in JavaScript, and test both matching and non-matching branches of every conditional.
