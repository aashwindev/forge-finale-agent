// CSV files imported as text by the browser bundle (scripts/build-check.ts, loader: text).
declare module '*.csv' { const text: string; export default text; }
declare module '*.txt' { const text: string; export default text; }
