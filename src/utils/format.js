export const padNumber = (num, total) => {
  const digits = String(total).length;
  return String(num).padStart(digits, "0");
};