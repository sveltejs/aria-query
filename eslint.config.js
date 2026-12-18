import js from '@eslint/js';
import globals from 'globals';

/** @type {import('eslint').Linter.Config[]} */
export default [
	js.configs.recommended,
	{
		languageOptions: {
			globals: globals.node
		},
		rules: {
			'no-duplicate-imports': 'error',
			'no-restricted-properties': [
				'error',
				{ object: 'test', property: 'only', message: 'Do not check in test.only tests.' }
			],
			'no-unused-vars': ['error', { args: 'after-used', argsIgnorePattern: '^_' }],
			'no-var': 'error',
			'object-shorthand': ['error', 'always'],
			'prefer-arrow-callback': 'error',
			'prefer-const': ['error', { destructuring: 'all' }]
		}
	}
];
