// Reexport the native module. On web, it will be resolved to Test1Module.web.ts
// and on native platforms to Test1Module.ts
export { default } from './Test1Module';
export { default as Test1View } from './Test1View';
export * from  './Test1.types';
