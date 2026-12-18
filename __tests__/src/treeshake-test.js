import { rollup } from 'rollup';
import { expect, test } from 'vitest';

/**
 * Bundles `code`, whose imports resolve from the repository root
 * @param {string} code
 */
async function bundle(code) {
	const build = await rollup({
		input: 'entry',
		plugins: [
			{
				name: 'entry',
				resolveId: (id) => (id === 'entry' ? id : null),
				load: (id) => (id === 'entry' ? code : null)
			}
		]
	});
	const { output } = await build.generate({});
	await build.close();
	return output[0];
}

test('an unused import bundles to nothing', async () => {
	const chunk = await bundle(`import { aria, dom, roles } from './src/index.js';`);
	expect(chunk.code.trim()).toBe('');
});

test.each(['aria', 'dom'])('%s leaves out the role data', async (name) => {
	const chunk = await bundle(`export { ${name} } from './src/index.js';`);
	const rendered = Object.entries(chunk.modules).filter(([, m]) => m.renderedLength > 0);
	expect(rendered.map(([id]) => id).filter((id) => id.endsWith('roles.js'))).toEqual([]);
});
