import { Image } from 'antd';
import React from 'react';

const App: React.FC = () => (
  <Image.PreviewGroup>
    <Image width={200} src="assets/preview-1.svg" />
    <Image
      width={200}
      src="assets/preview-2.svg"
    />
  </Image.PreviewGroup>
);

export default App;
