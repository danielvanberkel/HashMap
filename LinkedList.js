import { Node } from "./Node.js";

export class LinkedList {
	constructor() {
		this.head = null;
		this.tail = null;
		this.length = 0;
	}

	append(key, value) {
		// adds a new node containing value to the end of the list.
		const node = new Node(key, value);

		if (this.head === null) {
			this.head = node;
		} else {
			this.tail.next = node;
		}

		this.tail = node;
		this.length++;
	}

	prepend(key, value) {
		// adds a new node containing value to the start of the list.
		const node = new Node(key, value);

		if (this.head === null) {
			this.head = node;
			this.tail = node;
		} else {
			node.next = this.head;
			this.head = node;
		}

		this.length++;
	}

	size() {
		return this.length;
	}

	getHead() {
		// returns the value of the first node in the list. If the list is empty, it should return null.
		return this.head?.value;
	}

	getTail() {
		// returns the value of the final node in the list. If the list is empty, it should return null.
		return this.tail?.value;
	}

	at(index) {
		// returns the value of the node at the given index. If there’s no node at the given index, it should return null.
		if (index < 0) return null;

		let i = 0;
		let current = this.head;

		while (i < index) {
			if (current.next === null) {
				return null;
			}
			current = current.next;
			i++;
		}

		return current.value;
	}

	pop() {
		// removes the head node from the list and return its value. If it’s used on an empty list, it should just return null.
		if (this.head === null) {
			return null;
		}

		const value = this.head.value;
		this.head = this.head.next;

		if (this.head === null) {
			this.tail = null;
		}

		this.length--;

		return value;
	}

	contains(value) {
		// returns true if the passed in value is in the list and otherwise returns false.

		let current = this.head;

		while (current !== null) {
			if (current.value === value) {
				return true;
			}
			current = current.next;
		}

		return false;
	}

	getNodeByKey(key) {
		let current = this.head;

		while (current !== null) {
			if (current.key === key) {
				return current;
			}
			current = current.next;
		}

		return null;
	}

	removeNodeByKey(key) {
		let current = this.head;
		let previous = null;

		while (current !== null) {
			if (current.key === key) {
				// If we found the key...
				if (previous === null) {
					// If it's the head, we tell the head to skip one node
					this.head = current.next;
				} else {
					// Otherwise, we tell the previous node to skip the current node, essentially removing it from the list
					previous.next = current.next;
				}
				if (current === this.tail) {
					// If we remove the tail, the new tail should become the previous node
					this.tail = previous;
				}
				this.length--;
				return true;
			}

			previous = current;
			current = current.next;
		}

		return false;
	}

	findIndex(value) {
		// returns the index of the node containing the given value. If the value can’t be found in the list, it should return -1.
		// If more than one node has a value matching the given value, it should return the index of the first node with the matching value.
		let i = 0;
		let current = this.head;

		while (current !== null) {
			if (current.value === value) {
				return i;
			}

			current = current.next;
			i++;
		}

		return -1;
	}

	isEmpty() {
		return this.head === null;
	}

	toString() {
		// represents your LinkedList objects as strings, so you can print them out and preview them in the console.
		// If the list is empty, it should return an empty string. The format should be: ( value ) -> ( value ) -> ( value ) -> null.
		if (!this.head) return "( empty list )";

		let current = this.head;
		const strParts = [];

		while (current !== null) {
			strParts.push(`( ${current.value} )`);
			current = current.next;
		}

		return strParts.join(" -> ") + " -> null";
	}
}
