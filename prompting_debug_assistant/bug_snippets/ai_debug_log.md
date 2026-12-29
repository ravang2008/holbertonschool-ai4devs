## Bug 1 – bug1.py
**AI Diagnosis**: `start_index = len(items) - n + 1` adds an extra `+ 1`, causing the loop to skip the first required element and return only `n - 1` items (failing completely when `n == len(items)`).
**Suggested Fix**: Remove `+ 1` so it becomes `start_index = len(items) - n`.
**Alternative Fixes Tested**: Using Python slicing `return items[-n:]` (works as well, though requires keeping the `if n <= 0: return []` guard).
**Result**: Fix works as expected. `get_last_n_items(numbers, 3)` returns `[30, 40, 50]` and `get_last_n_items(numbers, 5)` returns `[10, 20, 30, 40, 50]`.

## Bug 2 – bug2.py
**AI Diagnosis**: In `user_list`, the first user's `"age"` is stored as a string (`"22"`) instead of an integer. Adding a string to an integer in `total += user["age"]` throws a `TypeError: unsupported operand type(s) for +=: 'int' and 'str'`.
**Suggested Fix**: Change `"age": "22"` to `"age": 22` in `user_list`, or safely convert it with `total += int(user["age"])` inside the loop.
**Alternative Fixes Tested**: Converting with `int(user["age"])` inside the loop works even if incoming data contains numeric strings.
**Result**: Fix works as expected. `calculate_average_age(user_list)` returns `22.333333333333332`.

## Bug 3 – bug3.js
**AI Diagnosis**: Two logical issues exist: `max` is initialized to `0` (which fails for arrays containing only negative numbers), and the comparison `if (prices[i] < max)` checks for a smaller value instead of a larger one.
**Suggested Fix**: Initialize `let max = prices[0];` (with an empty-array check) and change the condition to `if (prices[i] > max)`.
**Alternative Fixes Tested**: Using `Math.max(...prices)` (also works cleanly for both positive and negative arrays).
**Result**: Fix works as expected. `findMaxPrice(cartPrices)` returns `89` and `findMaxPrice(discounts)` returns `-2`.

## Bug 4 – bug4.js
**AI Diagnosis**: The loop condition `i <= users.length` causes an off-by-one error. On the final iteration, `users[users.length]` is `undefined`, throwing `TypeError: Cannot read properties of undefined (reading 'name')`.
**Suggested Fix**: Change the loop condition from `i <= users.length` to `i < users.length`.
**Alternative Fixes Tested**: Using `users.map(user => user.name.toUpperCase())` (cleaner and avoids manual index handling).
**Result**: Fix works as expected. `formatUserNames(members)` returns `['KAMRAN', 'NIGAR', 'TURAL']`.

## Bug 5 – bug5.c
**AI Diagnosis**: Syntax error on line 6 inside `sum_array`: the statement `total += arr[i]` is missing a trailing semicolon (`;`), which prevents the C code from compiling.
**Suggested Fix**: Add a semicolon at the end of line 6: `total += arr[i];`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. The program compiles without errors and prints `Sum: 50`.