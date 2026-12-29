## Bug 1 – bug1.py
**Intended behavior:** Return the last n items of a list in their original order.
**Issue type:** Off-by-one error / loop logic issue.
**Notes:** `start_index` adds `+ 1`, so it skips the first required element and returns only `n - 1` items (including when `n == len(items)`).

## Bug 2 – bug2.py
**Intended behavior:** Calculate and return the average age from a list of user dictionaries.
**Issue type:** Misuse of data types / runtime exception (`TypeError`).
**Notes:** One user's `"age"` value is stored as a string (`"22"`) instead of an integer, causing `total += user["age"]` to crash with a `TypeError`.

## Bug 3 – bug3.js
**Intended behavior:** Find and return the maximum numeric value in an array.
**Issue type:** Logical error.
**Notes:** The condition uses `<` instead of `>`, and `max` is initialized to `0` instead of the first element of the array, so it fails for both positive and negative arrays.

## Bug 4 – bug4.js
**Intended behavior:** Convert every user's name in the array to uppercase and return a new array.
**Issue type:** Runtime exception / off-by-one loop error.
**Notes:** The loop uses `i <= users.length` instead of `i < users.length`. On the final iteration, `users[i]` is `undefined`, throwing a `TypeError` when accessing `.name`.

## Bug 5 – bug5.c
**Intended behavior:** Calculate and print the sum of all integers in an array.
**Issue type:** Syntax error.
**Notes:** Line 6 (`total += arr[i]`) is missing a trailing semicolon (`;`), preventing the program from compiling.