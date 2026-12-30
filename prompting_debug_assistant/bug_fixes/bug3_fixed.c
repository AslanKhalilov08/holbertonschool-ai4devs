#include <stdio.h>

int calculate_sum(int arr[], int size)
{
    int sum = 0;

    for (int i = 0; i < size; i++)
    {
        sum += arr[i];   /* Fixed: added missing semicolon */
    }

    return sum;
}

int main(void)
{
    int values[] = {4, 8, 15, 16, 23, 42};
    int len = sizeof(values) / sizeof(values[0]);

    printf("Sum: %d\n", calculate_sum(values, len));
    return 0;
}
