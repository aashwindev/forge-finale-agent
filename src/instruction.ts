// The one instruction used for sample inputs, the test set and the judges' inputs alike
// (the brief requires the same instruction on finale day). The as-of date is optional:
// without it the audit runs as of the latest date in the file.
export const INSTRUCTION = (file: string, asOf?: string) =>
  `Audit ${file} for compensation banks and lenders owe us under RBI rules${asOf ? ` as of ${asOf}` : ''}. File the claims and book them.`;
