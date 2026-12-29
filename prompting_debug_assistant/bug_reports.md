## Bug Report – bug1.py
- **File Name**: `bug1.py` (fixed: `bug1_fixed.py`)
- **Summary**: Off-by-one error causing `get_last_n_items` to return `n - 1` items instead of `n`.
- **Root Cause**: `start_index = len(items) - n + 1` added an extra `+ 1`, skipping the first required element (and returning fewer items even when `n == len(items)`).
- **Resolution**: **AI suggestion**: Remove `+ 1` so `start_index = len(items) - n` (or use slicing `items[-n:]`). **Manual edit**: Kept the explicit `for` loop and the `if n <= 0: return []` guard for clarity and edge-case safety.
  - Before: `start_index = len(items) - n + 1`
  - After: `start_index = len(items) - n`
- **Lesson Learned**: Always double-check index boundaries and test edge cases like `n == len(items)` and `n <= 0`.

## Bug Report – bug2.py
- **File Name**: `bug2.py` (fixed: `bug2_fixed.py`)
- **Summary**: Runtime `TypeError` when calculating the average age from a list of user dictionaries.
- **Root Cause**: In `user_list`, one user's `"age"` value was stored as a string (`"22"`) instead of an integer, causing `total += user["age"]` to crash.
- **Resolution**: **AI suggestion**: Change `"age": "22"` to `"age": 22` or cast values with `int(user["age"])`. **Manual edit**: Applied both fixes—corrected the input data type and added `int(user["age"])` inside the loop to handle numeric strings safely.
  - Before: `total += user["age"]` and `"age": "22"`
  - After: `total += int(user["age"])` and `"age": 22`
- **Lesson Learned**: Validate and sanitize input data types before performing arithmetic operations.

## Bug Report – bug3.js
- **File Name**: `bug3.js` (fixed: `bug3_fixed.js`)
- **Summary**: Logical error causing `findMaxPrice` to return incorrect maximum values for both positive and negative arrays.
- **Root Cause**: `max` was initialized to `0` (breaking negative-only arrays) and the comparison used `<` instead of `>`.
- **Resolution**: **AI suggestion**: Initialize `let max = prices[0];` and change the condition to `if (prices[i] > max)`. **Manual edit**: Added an empty-array check (`if (prices.length === 0) return null;`) and started the loop at `i = 1`.
  - Before: `let max = 0;` and `if (prices[i] < max)`
  - After: `let max = prices[0];` and `if (prices[i] > max)`
- **Lesson Learned**: Never initialize a max/min tracker to `0`; initialize from the first element of the array and test with negative numbers and empty arrays.

## Bug Report – bug4.js
- **File Name**: `bug4.js` (fixed: `bug4_fixed.js`)
- **Summary**: Runtime `TypeError: Cannot read properties of undefined (reading 'name')` when formatting user names.
- **Root Cause**: The loop condition used `i <= users.length` instead of `i < users.length`, accessing `users[users.length]` (`undefined`) on the final iteration.
- **Resolution**: **AI suggestion**: Change the loop condition to `i < users.length` (or use `users.map()`). **Manual edit**: Kept the standard `for` loop for consistency with the original code style and fixed the boundary condition.
  - Before: `for (let i = 0; i <= users.length; i++)`
  - After: `for (let i = 0; i < users.length; i++)`
- **Lesson Learned**: Always use strict `<` when iterating up to an array's `.length` to avoid out-of-bounds access.

## Bug Report – bug5.c
- **File Name**: `bug5.c` (fixed: `bug5_fixed.c`)
- **Summary**: Compilation failure due to a syntax error in `sum_array`.
- **Root Cause**: The statement `total += arr[i]` on line 6 was missing a trailing semicolon (`;`).
- **Resolution**: **AI suggestion**: Add the missing semicolon at the end of line 6. **Manual edit**: None required; applied the AI fix directly and verified compilation with `gcc`.
  - Before: `total += arr[i]`
  - After: `total += arr[i];`
- **Lesson Learned**: Always compile and check compiler error messages early, as they pinpoint syntax issues like missing semicolons immediately.