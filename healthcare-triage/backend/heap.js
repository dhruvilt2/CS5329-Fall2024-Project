class MinHeap {
    constructor() {
      this.heap = [];
    }
  
    getHeap() {
      return this.heap;
    }
  
    insert(task) {
      this.heap.push(task);
      this.bubbleUp();
    }
  
    extractMin() {
      if (this.heap.length < 2) return this.heap.pop();
      const min = this.heap[0];
      this.heap[0] = this.heap.pop();
      this.bubbleDown();
      return min;
    }
  
    bubbleUp() {
      let index = this.heap.length - 1;
      while (index > 0) {
        let parentIndex = Math.floor((index - 1) / 2);
        if (this.heap[parentIndex].urgency <= this.heap[index].urgency) break;
        [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
        index = parentIndex;
      }
    }
  
    bubbleDown() {
      let index = 0;
      const length = this.heap.length;
      const element = this.heap[0];
  
      while (true) {
        let leftChildIndex = 2 * index + 1;
        let rightChildIndex = 2 * index + 2;
        let swap = null;
  
        if (leftChildIndex < length) {
          if (this.heap[leftChildIndex].urgency < element.urgency) {
            swap = leftChildIndex;
          }
        }
        if (rightChildIndex < length) {
          if (
            this.heap[rightChildIndex].urgency < (swap === null ? element.urgency : this.heap[leftChildIndex].urgency)
          ) {
            swap = rightChildIndex;
          }
        }
        if (swap === null) break;
  
        this.heap[index] = this.heap[swap];
        this.heap[swap] = element;
        index = swap;
      }
    }
  }
  
  module.exports = { MinHeap };
  