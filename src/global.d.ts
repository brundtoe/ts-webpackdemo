// Side-effect imports of stylesheets are handled by webpack loaders.
// Needed since TypeScript 6.0 enables noUncheckedSideEffectImports by default.
declare module '*.css';

declare module 'usng.js' {
    export interface ConverterOptions {
        [key: string]: any;
    }

    export interface ConverterInstance {
        // Add specific methods if needed, e.g.:
        // LLtoUSNG?(lat: number, lon: number, precision: number): string;
        [key: string]: any;
    }

    export const Converter: {
        new (options?: ConverterOptions): ConverterInstance;
        (options?: ConverterOptions): ConverterInstance;
    };
}

declare module '*/cities.json' {
    interface City {
        id: number
        city: string
        municipality: string
        region: string
        zipcode: number
        lat: number
        lon: number
        population: number
        zone: number | null
        easting: number | null
        northing: number | null
    }

    const value: Array<City>
    export default value
}

