module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Split all grouped import specifiers into separate statements',
      recommended: false,
    },
    fixable: 'code',
    schema: [],
  },

  create(context) {
    return {
      ImportDeclaration(node) {
        if (!node.specifiers || node.specifiers.length <= 1) return;

        const source = context.getSourceCode();
        const importPath = source.getText(node.source);

        const replacements = node.specifiers.map((specifier) => {
          switch (specifier.type) {
            case 'ImportDefaultSpecifier':
              return `import ${specifier.local.name} from ${importPath};`;

            case 'ImportNamespaceSpecifier':
              return `import * as ${specifier.local.name} from ${importPath};`;

            case 'ImportSpecifier': {
              const local = specifier.local.name;
              const imported = specifier.imported.name;
              const alias = imported === local ? '' : ` as ${local}`;
              return `import { ${imported}${alias} } from ${importPath};`;
            }

            default:
              return '';
          }
        });

        context.report({
          node,
          message: 'Split grouped import into separate statements',
          fix(fixer) {
            return fixer.replaceText(node, replacements.join('\n'));
          },
        });
      },
    };
  },
};
