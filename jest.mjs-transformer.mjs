// TypeScript keeps ESM syntax for .mjs files even with "module": "commonjs".
// Some msw dependencies (e.g. rettime) are only published as .mjs, so present
// them to TypeScript as .js in order to get CommonJS that Jest can load.
import ts from 'typescript'

export default {
  process(source, filename) {
    const { outputText } = ts.transpileModule(source, {
      fileName: filename.replace(/\.mjs$/, '.js'),
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2019,
        esModuleInterop: true,
        allowJs: true,
      },
    })
    return { code: outputText }
  },
}
