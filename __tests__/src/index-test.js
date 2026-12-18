import { expect, test } from 'vitest';
import * as index from '../../src/index.js';
import aria from '../../src/ariaPropsMap.js';
import dom from '../../src/domMap.js';
import roles from '../../src/rolesMap.js';
import elementRoles from '../../src/elementRoleMap.js';
import roleElements from '../../src/roleElementMap.js';

test('exports each map', () => {
	expect(Object.keys(index).sort()).toEqual([
		'aria',
		'dom',
		'elementRoles',
		'roleElements',
		'roles'
	]);
	expect(index.aria).toBe(aria);
	expect(index.dom).toBe(dom);
	expect(index.roles).toBe(roles);
	expect(index.elementRoles).toBe(elementRoles);
	expect(index.roleElements).toBe(roleElements);
});
