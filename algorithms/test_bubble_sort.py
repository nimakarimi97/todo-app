"""
This module contains unit tests for the bubble sort implementation.
"""

import unittest
from bubble_sort import bubble_sort

class TestBubbleSort(unittest.TestCase):
    """
    Test cases for the bubble_sort function.
    """

    def test_sorted_list(self):
        """Test sorting an already sorted list."""
        arr = [1, 2, 3, 4, 5]
        self.assertEqual(bubble_sort(arr), [1, 2, 3, 4, 5])

    def test_unsorted_list(self):
        """Test sorting an unsorted list."""
        arr = [64, 34, 25, 12, 22, 11, 90]
        expected = [11, 12, 22, 25, 34, 64, 90]
        self.assertEqual(bubble_sort(arr), expected)

    def test_reverse_sorted_list(self):
        """Test sorting a list in reverse order."""
        arr = [5, 4, 3, 2, 1]
        self.assertEqual(bubble_sort(arr), [1, 2, 3, 4, 5])

    def test_empty_list(self):
        """Test sorting an empty list."""
        self.assertEqual(bubble_sort([]), [])

    def test_single_element_list(self):
        """Test sorting a list with a single element."""
        self.assertEqual(bubble_sort([1]), [1])

    def test_duplicate_elements(self):
        """Test sorting a list with duplicate elements."""
        arr = [3, 1, 2, 1, 3]
        self.assertEqual(bubble_sort(arr), [1, 1, 2, 3, 3])

if __name__ == '__main__':
    unittest.main()
