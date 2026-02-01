import { LinkedList } from "./LinkedList";

class HashMap {
	constructor(loadFactor = 0.75, capacity = 16) {
		this.loadFactor = loadFactor;
		this.capacity = capacity;
		this.buckets = new Array(this.capacity);
	}

	shouldGrow() {
		const growThreshold = this.loadFactor * this.capacity;
		return this.buckets.length > growThreshold;
	}

	grow() {
		const oldBuckets = this.buckets;
		this.capacity = this.capacity * 2;
		this.buckets = new Array(this.capacity);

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

	hash(key) {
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
		const index = hash(key);
		let bucket = this.buckets[index];

		if (bucket === undefined) {
			// If bucket is still empty, fill it with a LinkedList
			bucket = new LinkedList();
			this.buckets[index] = bucket;
			bucket.append(key, value);
		} else {
			const node = bucket.getNodeByKey(key);

			// Check if key already exists in the LinkedList.
			// If it does, overwrite its associated value.
			if (node !== null) {
				node.value = value;
				// If it doesn't exist, we have a collision and should append to the LinkedList
			} else {
				bucket.append(key, value);
			}
		}

		//TODO implement growth
	}

	get(key) {
		// Look up the bucket based on the hashed key
		const index = hash(key);
		let bucket = this.buckets[index];

		if (bucket === undefined) {
			return null;
		} else {
			return bucket.getNodeByKey(key).value;
		}
	}

	has(key) {}

	remove(key) {}

	length() {}

	clear() {}

	keys() {}

	values() {}

	entries() {}
}
