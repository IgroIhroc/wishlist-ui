import vue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'

export default [
  ...vue.configs['flat/essential'],
  {
    files: ['src/**/*.ts', 'src/**/*.vue'],
    rules: {
      'no-debugger': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
    },
    plugins: { '@typescript-eslint': tseslint.plugin },
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: { parser: tseslint.parser },
  },
  {
    files: ['src/**/*.vue'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
    rules: {
      'vue/multi-word-component-names': ['error', {
        ignores: ['Login', 'Register', 'Welcome', 'Wishlists'],
      }],
    },
  },
]
