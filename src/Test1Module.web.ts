import { registerWebModule, NativeModule } from 'expo';

import { Test1ModuleEvents } from './Test1.types';

class Test1Module extends NativeModule<Test1ModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(Test1Module, 'Test1Module');
