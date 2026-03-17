"""
Main entry point for showcasing algorithm implementations.
"""

from binary_search import binary_search
from bubble_sort import bubble_sort

def example_binary_search():
    """
    Example usage of the binary search algorithm.
    """
    print("--- Binary Search Example ---")
    arr = [2, 3, 4, 10, 40]
    target = 10
    print(f"Array: {arr}")
    print(f"Target: {target}")
    
    result = binary_search(arr, target)
    if result != -1:
        print(f"Element is present at index {result}\n")
    else:
        print("Element is not present in array\n")

def example_bubble_sort():
    """
    Example usage of the bubble sort algorithm.
    """
    print("--- Bubble Sort Example ---")
    arr = [64, 34, 25, 12, 22, 11, 90]
    print(f"Original Array: {arr}")
    
    # We pass a copy so we don't mutate the original list reference 
    # printed above, just to show the clear before/after
    sorted_arr = bubble_sort(arr.copy())
    print(f"Sorted Array: {sorted_arr}\n")

def main():
    """
    The main method to execute all examples.
    """
    example_binary_search()
    example_bubble_sort()

if __name__ == "__main__":
    main()
