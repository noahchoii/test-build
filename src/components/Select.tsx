import { Select, Text, VStack } from "@vapor-ui/core";
import { ChevronDownOutlineIcon } from "@vapor-ui/icons";
import { useState } from "react";

type Option = {
  value: string;
  label: string;
};

const countries: Option[] = [
  { value: "us", label: "United States" },
  { value: "ca", label: "Canada" },
  { value: "mx", label: "Mexico" },
  { value: "uk", label: "United Kingdom" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "jp", label: "Japan" },
  { value: "kr", label: "South Korea" },
];

const sizes = [
  { value: "xs", label: "Extra Small" },
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
  { value: "xl", label: "Extra Large" },
];

export const SelectTest = () => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedSize, setSelectedSize] = useState("md");
  //   const [selectedMultiple, setSelectedMultiple] = useState<string[]>([]);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Select</Text>
      <Select.Root
        value={selectedCountry}
        onValueChange={(value) => setSelectedCountry(value as string)}
        placeholder="Select a country..."
      >
        <Select.Trigger>
          <Select.Value />
          <Select.TriggerIcon>
            <ChevronDownOutlineIcon />
          </Select.TriggerIcon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content>
            {countries.map((country) => (
              <Select.Item key={country.value} value={country.value}>
                {country.label}
                <Select.ItemIndicator>✓</Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {selectedCountry && (
        <Text typography="body3">
          Selected: {countries.find((c) => c.value === selectedCountry)?.label}
        </Text>
      )}

      <Text typography="heading6">Select with Default Value</Text>
      <Select.Root
        value={selectedSize}
        onValueChange={(value) => setSelectedSize(value as string)}
        placeholder="Select size..."
      >
        <Select.Trigger>
          <Select.Value />
          <Select.TriggerIcon>
            <ChevronDownOutlineIcon />
          </Select.TriggerIcon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content>
            {sizes.map((size) => (
              <Select.Item key={size.value} value={size.value}>
                {size.label}
                <Select.ItemIndicator>✓</Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      <Text typography="body3">
        Selected size: {sizes.find((s) => s.value === selectedSize)?.label}
      </Text>

      <Text typography="heading6">Select Sizes</Text>
      <VStack gap="$50">
        <Select.Root size="sm" placeholder="Small select">
          <Select.Trigger>
            <Select.Value />
            <Select.TriggerIcon>
              <ChevronDownOutlineIcon />
            </Select.TriggerIcon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content>
              <Select.Item value="sm1">Small Option 1</Select.Item>
              <Select.Item value="sm2">Small Option 2</Select.Item>
            </Select.Content>
          </Select.Portal>
        </Select.Root>

        <Select.Root size="md" placeholder="Medium select">
          <Select.Trigger>
            <Select.Value />
            <Select.TriggerIcon>
              <ChevronDownOutlineIcon />
            </Select.TriggerIcon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content>
              <Select.Item value="md1">Medium Option 1</Select.Item>
              <Select.Item value="md2">Medium Option 2</Select.Item>
            </Select.Content>
          </Select.Portal>
        </Select.Root>

        <Select.Root size="lg" placeholder="Large select">
          <Select.Trigger>
            <Select.Value />
            <Select.TriggerIcon>
              <ChevronDownOutlineIcon />
            </Select.TriggerIcon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content>
              <Select.Item value="lg1">Large Option 1</Select.Item>
              <Select.Item value="lg2">Large Option 2</Select.Item>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </VStack>

      <Text typography="heading6">Disabled Select</Text>
      <Select.Root disabled placeholder="This select is disabled">
        <Select.Trigger>
          <Select.Value />
          <Select.TriggerIcon>
            <ChevronDownOutlineIcon />
          </Select.TriggerIcon>
        </Select.Trigger>
      </Select.Root>

      <Text typography="heading6">Select with Groups</Text>
      <Select.Root placeholder="Select with groups...">
        <Select.Trigger>
          <Select.Value />
          <Select.TriggerIcon>
            <ChevronDownOutlineIcon />
          </Select.TriggerIcon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content>
            <Select.Group>
              <Select.GroupLabel>North America</Select.GroupLabel>
              <Select.Item value="us-group">United States</Select.Item>
              <Select.Item value="ca-group">Canada</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Group>
              <Select.GroupLabel>Europe</Select.GroupLabel>
              <Select.Item value="uk-group">United Kingdom</Select.Item>
              <Select.Item value="fr-group">France</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </VStack>
  );
};
