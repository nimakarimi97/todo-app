"""
This module contains the implementation of the bubble sort algorithm.
"""

def bubble_sort(arr):
    """
    Perform a bubble sort to sort a list of elements in ascending order.
    
    Args:
        arr (list): A list of elements to be sorted.

    Returns:
        list: The sorted list.
    """
    n = len(arr)
    
    for i in range(n):
        # Flag to optimize the algorithm if the array is already sorted
        swapped = False

        # Last i elements are already in place
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                # Swap if the element found is greater than the next element
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True

        # If no elements were swapped, the array is sorted
        if not swapped:
            break

    return arr
