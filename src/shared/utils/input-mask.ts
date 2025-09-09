export function inputMask(
  value: string,
  mask: string,
  placeholder = "_"
): string {
  const numbers = value.replace(/\D/g, "");
  let result = "";
  let numberIndex = 0;

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === placeholder) {
      if (numberIndex < numbers.length) {
        result += numbers[numberIndex];
        numberIndex++;
      } else {
        break;
      }
    } else {
      result += mask[i];
    }
  }

  return result;
}
