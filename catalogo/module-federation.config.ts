// catalogo/module-federation.config.ts
import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';
export default createModuleFederationConfig({
  name: 'catalogo',
  exposes: {
    './Saludo': './src/Saludo',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});