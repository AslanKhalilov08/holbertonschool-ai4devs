## Bug 1 – bug1_fixed.py
- **Input**: `[10, 20, 30, 40, 50], n=3`
- **Expected Output**: `[30, 40, 50]`
- **Actual Output**: `[30, 40, 50]` ✅
- **Additional Tests**:
  - `n=5` → Expected: `[10, 20, 30, 40, 50]`, Actual: `[10, 20, 30, 40, 50]` ✅
  - `n=0` → Expected: `[]`, Actual: `[]` ✅
- **Manual Tweaks**: Wrapped the start index in `max(0, len(items) - n)` to safely handle `n > len(items)`.

## Bug 2 – bug2_fixed.js
- **Input**: `[{ name: "Ali", profile: { email: "ALI@Example.com " } }, { name: "Sara", profile: null }, { name: "Murad" }]`
- **Expected Output**: `["ali@example.com"]`
- **Actual Output**: `["ali@example.com"]` ✅
- **Manual Tweaks**: Added a `typeof email === "string" && email.trim() !== ""` check to skip empty or non-string emails safely.

## Bug 3 – bug3_fixed.c
- **Input**: `{4, 8, 15, 16, 23, 42}`
- **Expected Output**: `Sum: 108`
- **Actual Output**: `Sum: 108` ✅
- **Manual Tweaks**: None. Compiled cleanly with `gcc`.

## Bug 4 – bug4_fixed.py
- **Input**: `["72", "95", "88", "61", "100", "84"]`
- **Expected Output**: `Top 3: [100, 95, 88]`
- **Actual Output**: `Top 3: [100, 95, 88]` ✅
- **Manual Tweaks**: None.

## Bug 5 – bug5_fixed.js
- **Input**: `(100, false, "")`, `(100, true, "NONE")`, `(100, true, "SAVE20")`
- **Expected Output**: `100`, `90`, `72`
- **Actual Output**: `100`, `90`, `72` ✅
- **Manual Tweaks**: Added a third test case with `"SAVE20"` to confirm the coupon discount still triggers properly.
