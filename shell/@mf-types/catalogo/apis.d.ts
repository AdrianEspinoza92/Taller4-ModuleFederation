
    export type RemoteKeys = 'catalogo';
    type PackageType<T> = T extends 'catalogo' ? typeof import('catalogo') :any;