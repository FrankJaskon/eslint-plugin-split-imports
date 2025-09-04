const { RuleTester } = require('eslint');
const rule = require('../lib/rules/split-imports');

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
  },
});

ruleTester.run('split-imports', rule, {
  valid: [
    // Single imports should pass
    "import foo from 'module';",
    "import { foo } from 'module';",
    "import * as foo from 'module';",
    
    // Already split imports should pass
    "import foo from 'module';\nimport bar from 'module';",
    "import { foo } from 'module';\nimport { bar } from 'module';",
  ],
  
  invalid: [
    {
      code: "import { foo, bar, baz } from 'module';",
      output: "import { foo } from 'module';\nimport { bar } from 'module';\nimport { baz } from 'module';",
      errors: [{ message: 'Split grouped import into separate statements' }],
    },
    {
      code: "import React, { Component, useState } from 'react';",
      output: "import React from 'react';\nimport { Component } from 'react';\nimport { useState } from 'react';",
      errors: [{ message: 'Split grouped import into separate statements' }],
    },
    {
      code: "import { foo as bar, baz } from 'module';",
      output: "import { foo as bar } from 'module';\nimport { baz } from 'module';",
      errors: [{ message: 'Split grouped import into separate statements' }],
    },
  ],
});

console.log('All tests passed!');
