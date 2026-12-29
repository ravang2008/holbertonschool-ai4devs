#include <stdio.h>

int sum_array(int arr[], int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += arr[i];
    }
    return total;
}

int main(void) {
    int numbers[] = {5, 10, 15, 20};
    int length = 4;
    printf("Sum: %d\n", sum_array(numbers, length));
    return 0;
}