// The one instruction used for sample inputs, the test set and the judges' inputs alike
// (the brief requires the same instruction on finale day). The as-of date is optional:
// without it the audit runs as of the latest date in the file.
// A path with a space or a bracket is quoted, so the model passes it whole.
const quote = (file: string) => (/[^A-Za-z0-9_\-./]/.test(file) ? `"${file}"` : file);
export const INSTRUCTION = (file: string, asOf?: string) =>
  `Audit ${quote(file)} for compensation banks and lenders owe us under RBI rules${asOf ? ` as of ${asOf}` : ''}. File the claims and book them.`;
