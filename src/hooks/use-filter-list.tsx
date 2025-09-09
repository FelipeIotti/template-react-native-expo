import { getNestedValue } from "@/shared/utils/get-nested-value";
import { normalizeText } from "@/shared/utils/normalize-text";
import { useCallback, useMemo, useState } from "react";

export function useFilterList<
  T extends { [key: string]: any },
  K extends string = "data",
  S extends { [key in K]: T[] } = { [key in K]: T[] }
>(
  sections: S[],
  filterKeys: string[],
  dataKey: K = "data" as K,

  customFilter?: (item: T, normalizedSearchTerm: string) => boolean
) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return sections;

    const normalizedSearch = normalizeText(searchTerm);

    return sections.reduce<S[]>((acc, section) => {
      const items: T[] = section[dataKey];

      const filteredData = items.filter((item) => {
        if (customFilter) return customFilter(item, normalizedSearch);

        return filterKeys.some((key) => {
          const value = getNestedValue(item, key);
          return (
            typeof value === "string" &&
            normalizeText(value).includes(normalizedSearch)
          );
        });
      });

      if (filteredData.length > 0) {
        acc.push({
          ...section,
          [dataKey]: filteredData,
        });
      }

      return acc;
    }, []);
  }, [sections, searchTerm, filterKeys, customFilter, dataKey]);

  const onSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  return {
    filteredItems,
    searchTerm,
    onSearch,
  } as const;
}
