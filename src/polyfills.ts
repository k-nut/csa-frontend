if (typeof Object.groupBy !== "function") {
  Object.defineProperty(Object, "groupBy", {
    configurable: true,
    writable: true,
    value: function groupBy<T, K extends PropertyKey>(
      items: Iterable<T>,
      callback: (value: T, index: number) => K
    ): Partial<Record<K, T[]>> {
      const groups = Object.create(null) as Partial<Record<K, T[]>>;
      let index = 0;

      for (const item of items) {
        const key = callback(item, index++);
        const group = groups[key] || (groups[key] = []);
        group.push(item);
      }

      return groups;
    },
  });
}

if (typeof Array.prototype.toSorted !== "function") {
  Object.defineProperty(Array.prototype, "toSorted", {
    configurable: true,
    writable: true,
    value: function toSorted<T>(
      this: T[],
      compareFn?: (left: T, right: T) => number
    ): T[] {
      return [...this].sort(compareFn);
    },
  });
}