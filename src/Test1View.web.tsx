import * as React from 'react';

import { Test1ViewProps } from './Test1.types';

export default function Test1View(props: Test1ViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
