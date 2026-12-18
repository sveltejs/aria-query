import { expect, test } from 'vitest';

/**
 * Checks that every way of reading a map gives the same entries, and that
 * `get` and `has` find each key, even through an equal copy of it.
 * @template K, V
 * @param {import('../../src/types.js').QueryMap<K, V>} map
 * @param {K[]} [shadowed] keys that `get` matches to an earlier entry instead
 */
export function test_query_map(map, shadowed = []) {
	const entries = map.entries();

	test('keys, values, iteration and forEach match entries', () => {
		expect(map.keys()).toEqual(entries.map(([key]) => key));
		expect(map.values()).toEqual(entries.map(([, value]) => value));
		expect([...map]).toEqual(entries);

		/** @type {Array<[K, V]>} */
		const seen = [];
		map.forEach((value, key) => seen.push([key, value]));
		expect(seen).toEqual(entries);
	});

	test('get and has find every key', () => {
		for (const [key, value] of entries) {
			if (!shadowed.includes(key)) expect(map.get(structuredClone(key))).toBe(value);
			expect(map.has(structuredClone(key))).toBe(true);
		}
	});

	test('spreading into an object does not copy the iterator', () => {
		expect(Object.getOwnPropertySymbols({ ...map })).toEqual([]);
	});
}
