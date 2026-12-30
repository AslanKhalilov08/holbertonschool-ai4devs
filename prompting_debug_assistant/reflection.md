# Reflection on AI-Assisted Debugging

## Introduction
In this project, I created five intentionally flawed code snippets across Python, JavaScript, and C—covering off-by-one loops, runtime exceptions, syntax errors, library misuse, and logical bugs. I prompted an AI assistant to diagnose each issue, applied and tested the suggested fixes, and documented the outcomes. My goal was to evaluate how effectively AI supports real-world debugging and where human oversight remains essential.

## AI Strengths
The AI excelled at spotting clear, deterministic mistakes almost instantly. The easiest bugs were `bug3.c` (a missing semicolon in `sum += arr[i]`), `bug4.py` (misusing `list.sort()` instead of `sorted()`), and `bug5.js` (using assignment `=` instead of strict equality `===`). For example, in `bug4.py`, the AI immediately noted: `list.sort()` modifies the list in place and returns `None`, so slicing `sorted_scores[:3]` raises a `TypeError`. It also offered useful alternatives, such as Python slicing (`items[-n:]`) for `bug1.py` and defensive comparisons (`"SAVE20" === couponCode`) for `bug5.js`. Overall, these instant diagnoses made initial triage noticeably faster.

## AI Weaknesses
Although none of the five bugs completely stumped the AI, edge cases and defensive data validation were the hardest parts for it to cover fully on the first pass. In `bug1.py`, changing the loop bound from `len(items) - 1` to `len(items)` fixed the off-by-one error, but it did not automatically guard against `n > len(items)`. Similarly, in `bug2.js`, optional chaining (`users[i]?.profile?.email`) prevented the `TypeError` crash, yet it still left room for empty strings or non-string values to slip into the output array.

## Human Role
I had high trust in the AI for syntax errors and standard library rules, but moderate trust when it came to edge cases and business logic. Human intuition and manual edits were critical in three places: wrapping the start index in `max(0, len(items) - n)` in `bug1_fixed.py`, adding `typeof email === "string" && email.trim() !== ""` in `bug2_fixed.js`, and adding a third test case (`calculateFinalPrice(100, true, "SAVE20")`) in `bug5_fixed.js` to confirm the valid coupon branch still worked properly.

## Conclusion
AI made my debugging workflow faster overall by shortening root-cause analysis and providing clear explanations. However, speed without verification introduces risk. In real-world software engineering, AI works best as a collaborative assistant: it quickly identifies likely errors and proposes clean fixes, while the developer remains responsible for questioning assumptions, handling edge cases, and validating behavior with real tests. Combining AI speed with human skepticism produces the most reliable code.
