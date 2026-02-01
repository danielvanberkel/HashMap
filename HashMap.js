import { LinkedList } from "./LinkedList.js";

export class HashMap {
	constructor(loadFactor = 0.75, capacity = 16) {
		this.loadFactor = loadFactor;
		this.capacity = capacity;
		this.buckets = new Array(this.capacity);
		this.size = 0;
	}

	getCurrentLoad() {
		return this.size / this.capacity;
	}

	#shouldGrow() {
		const growThreshold = this.loadFactor * this.capacity;
		return this.size >= growThreshold;
	}

	#grow() {
		const oldBuckets = this.buckets;
		this.capacity = this.capacity * 2;
		this.buckets = new Array(this.capacity);
		this.size = 0; // Reset size to 0 because if we don't do so, the hashmap will think it is fuller than it is
		// (as we re-insert using set() below.

		for (const bucket of oldBuckets) {
			if (bucket !== undefined) {
				let current = bucket.head;
				while (current !== null) {
					this.set(current.key, current.value);
					current = current.next;
				}
			}
		}
	}

	#hash(key) {
		if (typeof key !== "string") {
			throw new TypeError("Parameter 'key' must be of type string.");
		}

		let hashCode = 0;
		const primeNumber = 31;

		for (let i = 0; i < key.length; i++) {
			hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
		}

		return hashCode;
	}

	set(key, value) {
		// Look up the bucket based on the hashed key
		const index = this.#hash(key);
		let bucket = this.buckets[index];

		if (bucket === undefined) {
			// If bucket is still empty, fill it with a LinkedList
			this.buckets[index] = new LinkedList();
			this.buckets[index].append(key, value);
			this.size++;
		} else {
			const node = bucket.getNodeByKey(key);

			// Check if key already exists in the LinkedList.
			// If it does, overwrite its associated value.
			if (node !== null) {
				node.value = value;
				// If it doesn't exist, we have a collision and should append to the LinkedList
			} else {
				bucket.append(key, value);
				this.size++;
			}
		}

		if (this.#shouldGrow()) {
			this.#grow();
		}
	}

	get(key) {
		// Look up the bucket based on the hashed key
		const index = this.#hash(key);
		const bucket = this.buckets[index];

		if (bucket === undefined) {
			return null;
		} else {
			const node = bucket.getNodeByKey(key);
			return node ? node.value : null;
		}
	}

	has(key) {
		// Look up the bucket based on the hashed key
		const index = this.#hash(key);
		const bucket = this.buckets[index];
		return bucket !== undefined && bucket.getNodeByKey(key) !== null;
	}

	remove(key) {
		// Look up the bucket based on the hashed key
		const index = this.#hash(key);
		const bucket = this.buckets[index];

		if (bucket === undefined) {
			return false;
		}

		const removed = bucket.removeNodeByKey(key);

		if (removed) {
			this.size--;
		}

		return removed;
	}

	length() {
		return this.size;
	}

	clear() {
		this.capacity = 16;
		this.buckets = new Array(this.capacity);
		this.size = 0;
	}

	keys() {
		let keys = [];
		for (const bucket of this.buckets) {
			if (bucket !== undefined) {
				let current = bucket.head;
				while (current !== null) {
					keys.push(current.key);
					current = current.next;
				}
			}
		}

		return keys;
	}

	values() {
		let values = [];
		for (const bucket of this.buckets) {
			if (bucket !== undefined) {
				let current = bucket.head;
				while (current !== null) {
					values.push(current.value);
					current = current.next;
				}
			}
		}

		return values;
	}

	entries() {
		let entries = [];

		for (const bucket of this.buckets) {
			if (bucket !== undefined) {
				let current = bucket.head;
				while (current !== null) {
					entries.push([current.key, current.value]);
					current = current.next;
				}
			}
		}

		return entries;
	}
}
