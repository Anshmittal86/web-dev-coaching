# Module

## What is Module

Module is a file contains some code so that we can reuse into another file and organized the code.

Note: A module is a file whose code is private by default. You share only what you export.

## Types of Module

1. Built in Module
2. 3rd Party Module
3. Custom Module

## Module System

We have two module system

1. CJS (CommonJS)

CommonJS is the older module system and still the default for .js files when package.json has no "type" field.

- import --> require(module_name)
- export --> module.exports

Note: Use .js and add "type": "commonjs" (optional) in package.json file or you can use just .cjs file extension.

```json
{ "type": "commonjs" }
```

Note: Newer Node versions (22+) check the code, so a .js file with no "type" that uses import/export runs as ESM anyway. Always set "type" in package.json, don't rely on Node guessing.

2. ESM (ES Modules)

ES Modules is a modern module system supports both browser and nodejs.

- import --> import
- export --> export (named and default)

Note: Use .js and add "type": "module" in package.json file or you can use just .mjs file extension.

```json
{ "type": "module" }
```
