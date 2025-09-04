# eslint-plugin-split-imports

[![npm version](https://badge.fury.io/js/eslint-plugin-split-imports.svg)](https://badge.fury.io/js/eslint-plugin-split-imports)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

ESLint plugin that enforces splitting grouped import statements into separate lines for better code readability and consistency.

## Installation

```bash
npm install --save-dev eslint-plugin-split-imports
```

## Usage

Add the plugin to your ESLint configuration:

```json
{
  "plugins": ["split-imports"],
  "rules": {
    "split-imports/split-imports": "warn"
  }
}
```

Or use the recommended configuration:

```json
{
  "extends": ["plugin:split-imports/recommended"]
}
```

## Rules

### split-imports/split-imports

This rule enforces splitting grouped import statements into separate lines.

**Examples of incorrect code:**

```javascript
// ❌ Grouped imports
import { foo, bar, baz } from 'module';
import React, { Component, useState } from 'react';
import * as utils, { helper } from './utils';
```

**Examples of correct code:**

```javascript
// ✅ Split imports
import { foo } from 'module';
import { bar } from 'module';
import { baz } from 'module';

import React from 'react';
import { Component } from 'react';
import { useState } from 'react';

import * as utils from './utils';
import { helper } from './utils';
```

## Configuration

The rule accepts no options and is automatically fixable.

## Why use this plugin?

- **Consistency**: Ensures all imports follow the same pattern
- **Readability**: Makes it easier to scan and understand import dependencies
- **Git diffs**: Reduces merge conflicts when multiple developers work on the same file
- **Tree shaking**: Makes it easier to identify unused imports

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/frankjaskon/eslint-plugin-split-imports/blob/master/LICENSE) file for details.

## Changelog

### 1.0.0
- Initial release
- Added `split-imports` rule
- Support for default, namespace, and named imports
- Auto-fix functionality
