import { NativeModule, requireNativeModule } from 'expo';

import { Test1ModuleEvents } from './Test1.types';

declare class Test1Module extends NativeModule<Test1ModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<Test1Module>('Test1');
