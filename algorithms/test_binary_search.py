"""
This module contains unit tests for the binary search implementation.
"""

import unittest
from binary_search import binary_search

class TestBinarySearch(unittest.TestCase):
    """
    Test cases for the binary_search function.
    """

    def test_element_present(self):
        """Test searching for an element that exists in the list."""
        arr = [2, 3, 4, 10, 40]
        self.assertEqual(binary_search(arr, 10), 3)
        self.assertEqual(binary_search(arr, 2), 0)
        self.assertEqual(binary_search(arr, 40), 4)

    def test_element_not_present(self):
        """Test searching for an element that does not exist in the list."""
        arr = [2, 3, 4, 10, 40]
        self.assertEqual(binary_search(arr, 5), -1)
        self.assertEqual(binary_search(arr, 1), -1)
        self.assertEqual(binary_search(arr, 100), -1)

    def test_empty_list(self):
        """Test searching in an empty list."""
        self.assertEqual(binary_search([], 10), -1)

    def test_single_element_list(self):
        """Test searching in a list with a single element."""
        self.assertEqual(binary_search([10], 10), 0)
        self.assertEqual(binary_search([10], 5), -1)

if __name__ == '__main__':
    unittest.main()
