import { NativeModule, requireNativeModule } from 'expo';
import Test1 from './Test1.types';

export default requireNativeModule<Test1>('Test1');
