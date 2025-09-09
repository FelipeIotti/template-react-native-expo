import { OptionsDTO } from "@/dtos/options-DTO";

export function formatObjectToOptions(
  object: Record<string, string | Record<string, string> | unknown>
): OptionsDTO[] {
  return Object.entries(object).map(([key]) => {
    return { label: key, value: key };
  });
}
