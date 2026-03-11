export const formatDate = (date: Date): string => {
  return date.toISOString();
};

export const getEnvVar = (key: string, defaultValue?: string): string => {
  return process.env[key] || defaultValue || "";
};
