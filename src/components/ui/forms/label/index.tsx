import { Text } from "../../text";

interface LabelProps {
  label?: string;
}
export function Label({ label }: LabelProps) {
  return (
    label && (
      <Text fontSize="sm" fontColor="secondary" fontWeight="headingLora">
        {label}
      </Text>
    )
  );
}
