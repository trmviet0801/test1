import { requireNativeView } from 'expo';
import * as React from 'react';

import { Test1ViewProps } from './Test1.types';

const NativeView: React.ComponentType<Test1ViewProps> =
  requireNativeView('Test1');

export default function Test1View(props: Test1ViewProps) {
  return <NativeView {...props} />;
}
