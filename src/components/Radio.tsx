import { Radio, Text, VStack, HStack } from "@vapor-ui/core";
import { useState } from "react";

export const RadioTest = () => {
  const [selectedValue, setSelectedValue] = useState("option1");
  const [, setSelectedSize] = useState("medium");
  const [selectedColor, setSelectedColor] = useState("");

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Radio Buttons</Text>
      <VStack gap="$50">
        <Text typography="body2">Option 1</Text>
        <Radio.Root
          name="basic-radio"
          value="option1"
          //   checked={selectedValue === "option1"}
          onChange={() => setSelectedValue("option1")}
        >
          <Radio.Indicator />
        </Radio.Root>
      </VStack>

      <Text typography="body3">Selected: {selectedValue}</Text>

      <Text typography="heading6">Radio Button Sizes</Text>
      <VStack gap="$50">
        <Text typography="body2">Small</Text>
        <Radio.Root
          name="size-radio"
          value="small"
          size="md"
          onChange={() => setSelectedSize("small")}
        >
          <Radio.Indicator />
        </Radio.Root>

        <Text typography="body2">Medium</Text>
        <Radio.Root
          name="size-radio"
          value="medium"
          size="lg"
          onChange={() => setSelectedSize("medium")}
        >
          <Radio.Indicator />
        </Radio.Root>
      </VStack>

      <Text typography="heading6">Radio Button States</Text>
      <VStack gap="$50">
        <Text typography="body2">Normal State</Text>
        <Radio.Root name="state-radio" value="normal">
          <Radio.Indicator />
        </Radio.Root>

        <Text typography="body2">Disabled State</Text>
        <Radio.Root name="state-radio" value="disabled" disabled>
          <Radio.Indicator />
        </Radio.Root>

        <Text typography="body2">Invalid State</Text>
        <Radio.Root name="state-radio" value="invalid" invalid>
          <Radio.Indicator />
        </Radio.Root>
      </VStack>

      <Text typography="heading6">Horizontal Radio Group</Text>
      <HStack gap="$100">
        <Text typography="body2">Red</Text>
        <Radio.Root name="color-radio" value="red" onChange={() => setSelectedColor("red")}>
          <Radio.Indicator />
        </Radio.Root>

        <Text typography="body2">Blue</Text>
        <Radio.Root name="color-radio" value="blue" onChange={() => setSelectedColor("blue")}>
          <Radio.Indicator />
        </Radio.Root>

        <Text typography="body2">Green</Text>
        <Radio.Root name="color-radio" value="green" onChange={() => setSelectedColor("green")}>
          <Radio.Indicator />
        </Radio.Root>
      </HStack>

      {selectedColor && <Text typography="body3">Selected color: {selectedColor}</Text>}
    </VStack>
  );
};
