// File Name: heap.js
//
// Author: H.Vaseem Ahmed, Dhruvil Thummar and Nikhil Reddy
// Date: 12/01/2024
// Project Group: 01
// 
// CS 5329.003 Fall 2024
// Instructor: Keshav Bhandari
//
// Implememntation of heap algorithm.

/**
 * Class representing a MinHeap data structure.
 */
class MinHeap {
  /**
   * Create an empty MinHeap.
   */
  constructor() {
      this.heap = []; // Initialize an empty array to store heap elements
  }

  /**
   * Insert a new value into the heap.
   * @param {Object} value - The value to insert into the heap, typically an object with an 'urgency' property.
   */
  insert(value) {
      this.heap.push(value); // Add the new value to the end of the heap
      this.bubbleUp(); // Restore the heap property by moving the new value up
  }

  /**
   * Remove and return the smallest value from the heap.
   * @returns {Object|null} - The smallest value or null if the heap is empty.
   */
  extractMin() {
      if (this.heap.length === 0) return null; // Return null if the heap is empty
      if (this.heap.length === 1) return this.heap.pop(); // If only one element, remove and return it

      const min = this.heap[0]; // Store the minimum value (root of the heap)
      this.heap[0] = this.heap.pop(); // Replace the root with the last element
      this.bubbleDown(); // Restore the heap property by moving the new root down
      return min; // Return the minimum value
  }

  /**
   * Restore the heap property for the entire heap.
   */
  heapify() {
      for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
          this.bubbleDown(i); // Restore the heap property from bottom up
      }
  }

  /**
   * Helper method to move a node up the heap to restore the heap property.
   */
  bubbleUp() {
      let index = this.heap.length - 1; // Start with the last element
      while (index > 0) {
          const parentIndex = Math.floor((index - 1) / 2); // Calculate parent index
          if (this.heap[index].urgency >= this.heap[parentIndex].urgency) break; // Stop if the heap property is satisfied

          // Swap current node with its parent to move up the heap
          [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
          index = parentIndex; // Move to the parent index
      }
  }

  /**
   * Helper method to move a node down the heap to restore the heap property.
   * @param {number} [index=0] - The index to start the bubble down process.
   */
  bubbleDown(index = 0) {
      const length = this.heap.length;
      const element = this.heap[index]; // Store the element to be moved down
      while (true) {
          let leftChildIndex = 2 * index + 1; // Calculate left child index
          let rightChildIndex = 2 * index + 2; // Calculate right child index
          let smallest = index; // Assume the current index is the smallest

          // Check if the left child exists and is smaller than the current element
          if (leftChildIndex < length && this.heap[leftChildIndex].urgency < this.heap[smallest].urgency) {
              smallest = leftChildIndex;
          }
          // Check if the right child exists and is smaller than the current smallest element
          if (rightChildIndex < length && this.heap[rightChildIndex].urgency < this.heap[smallest].urgency) {
              smallest = rightChildIndex;
          }
          // If the current element is already the smallest, the heap property is satisfied
          if (smallest === index) break;

          // Swap with the smallest child to move down the heap
          [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
          index = smallest; // Move to the smallest child index
      }
  }

  /**
   * Return the heap array (used for debugging or serving data).
   * @returns {Array} - The heap array.
   */
  getHeap() {
      return this.heap; // Return the internal array representing the heap
  }
}

module.exports = { MinHeap };