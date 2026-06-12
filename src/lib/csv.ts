export const escapeCsvField = (value: unknown): string => {
  const stringValue = value == null ? "" : String(value);
  const escapedValue = stringValue.replaceAll('"', '""');

  if (/[",\r\n]/.test(escapedValue)) {
    return `"${escapedValue}"`;
  }

  return escapedValue;
};

export const serializeCsvRow = (fields: unknown[]): string => fields.map(escapeCsvField).join(",");
