import { MultiSelect, Text, VStack, Badge } from "@vapor-ui/core";
import { ChevronDownOutlineIcon } from "@vapor-ui/icons";
import { useState } from "react";

type Option = {
  value: string;
  label: string;
};

const fruits: Option[] = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "date", label: "Date" },
  { value: "elderberry", label: "Elderberry" },
  { value: "fig", label: "Fig" },
];

export const MultiSelectTest = () => {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [selectedValues2, setSelectedValues2] = useState<string[]>(["apple", "banana"]);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Multi Select</Text>
      <MultiSelect.Root
        value={selectedValues}
        onValueChange={setSelectedValues}
        placeholder="Select fruits..."
      >
        <MultiSelect.Trigger>
          <MultiSelect.Value />
          <MultiSelect.TriggerIcon>
            <ChevronDownOutlineIcon />
          </MultiSelect.TriggerIcon>
        </MultiSelect.Trigger>
        <MultiSelect.Portal>
          <MultiSelect.Content>
            {fruits.map((fruit) => (
              <MultiSelect.Item key={fruit.value} value={fruit.value}>
                {fruit.label}
                <MultiSelect.ItemIndicator>✓</MultiSelect.ItemIndicator>
              </MultiSelect.Item>
            ))}
          </MultiSelect.Content>
        </MultiSelect.Portal>
      </MultiSelect.Root>

      {selectedValues.length > 0 && (
        <Text typography="body3">Selected: {selectedValues.join(", ")}</Text>
      )}

      <Text typography="heading6">Multi Select with Default Values</Text>
      <MultiSelect.Root
        value={selectedValues2}
        onValueChange={setSelectedValues2}
        placeholder="Select fruits..."
      >
        <MultiSelect.Trigger>
          <MultiSelect.Value />
          <MultiSelect.TriggerIcon>
            <ChevronDownOutlineIcon />
          </MultiSelect.TriggerIcon>
        </MultiSelect.Trigger>
        <MultiSelect.Portal>
          <MultiSelect.Content>
            {fruits.map((fruit) => (
              <MultiSelect.Item key={fruit.value} value={fruit.value}>
                {fruit.label}
                <MultiSelect.ItemIndicator>✓</MultiSelect.ItemIndicator>
              </MultiSelect.Item>
            ))}
          </MultiSelect.Content>
        </MultiSelect.Portal>
      </MultiSelect.Root>

      <VStack gap="$50">
        <Text typography="body3">Selected items as badges:</Text>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {selectedValues2.map((value) => {
            const fruit = fruits.find((f) => f.value === value);
            return <Badge key={value}>{fruit?.label}</Badge>;
          })}
        </div>
      </VStack>

      <Text typography="heading6">Disabled Multi Select</Text>
      <MultiSelect.Root disabled placeholder="This is disabled">
        <MultiSelect.Trigger>
          <MultiSelect.Value />
          <MultiSelect.TriggerIcon>
            <ChevronDownOutlineIcon />
          </MultiSelect.TriggerIcon>
        </MultiSelect.Trigger>
      </MultiSelect.Root>
    </VStack>
  );
};
