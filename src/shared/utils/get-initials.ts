export function getInitials(name: string) {
  const words = name.trim().split(" ");
  const firstLetter = words[0][0];
  const lastLetter = words[words.length - 1][0];
  return (firstLetter + lastLetter).toUpperCase();
}
