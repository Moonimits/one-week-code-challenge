export const capitalize = (str: string) => {
  const capitalized = str.charAt(0).toUpperCase() + str.slice(1);

  return capitalized;
};
