import { Radio, RadioGroup, Text, VStack } from "@vapor-ui/core";
import { useState } from "react";

export const RadioGroupTest = () => {
  const [selectedValue, setSelectedValue] = useState("option1");
  const [selectedSize, setSelectedSize] = useState("medium");
  const [selectedPlan, setSelectedPlan] = useState("");

  const handleSelectedValue = (value: string) => {
    setSelectedValue(value);
  };

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Radio Group</Text>
      <RadioGroup.Root
        value={selectedValue}
        onValueChange={(value) => handleSelectedValue(value as string)}
      >
        <VStack gap="$50">
          <Radio.Root value="option1">
            <Radio.Indicator />
          </Radio.Root>
          <Text typography="body2">Option 1</Text>

          <Text typography="body2">Option 2</Text>
          <Radio.Root value="option2">
            <Radio.Indicator />
          </Radio.Root>

          <Text typography="body2">Option 3</Text>
          <Radio.Root value="option3">
            <Radio.Indicator />
          </Radio.Root>
        </VStack>
      </RadioGroup.Root>

      <Text typography="body3">Selected: {selectedValue}</Text>

      <Text typography="heading6">Radio Group All md Sizes</Text>
      <RadioGroup.Root
        size="md"
        value={selectedSize}
        onValueChange={(value) => setSelectedSize(value as string)}
      >
        <VStack gap="$50">
          <Text typography="body2">A</Text>
          <Radio.Root value="a">
            <Radio.Indicator />
          </Radio.Root>

          <Text typography="body2">B</Text>
          <Radio.Root value="b">
            <Radio.Indicator />
          </Radio.Root>
        </VStack>
      </RadioGroup.Root>
      <Text typography="heading6">Radio Group All lg Sizes</Text>
      <RadioGroup.Root
        size="lg"
        value={selectedSize}
        onValueChange={(value) => setSelectedSize(value as string)}
      >
        <VStack gap="$50">
          <Text typography="body2">A</Text>
          <Radio.Root value="a">
            <Radio.Indicator />
          </Radio.Root>

          <Text typography="body2">B</Text>
          <Radio.Root value="b">
            <Radio.Indicator />
          </Radio.Root>
        </VStack>
      </RadioGroup.Root>
      <Text typography="heading6">Radio Group Sizes</Text>
      <RadioGroup.Root
        value={selectedSize}
        onValueChange={(value) => setSelectedSize(value as string)}
      >
        <VStack gap="$50">
          <Text typography="body2">Medium</Text>
          <Radio.Root value="medium" size="md">
            <Radio.Indicator />
          </Radio.Root>

          <Text typography="body2">Large</Text>
          <Radio.Root value="large" size="lg">
            <Radio.Indicator />
          </Radio.Root>
        </VStack>
      </RadioGroup.Root>

      <Text typography="heading6">Radio Group with Complex Content</Text>
      <RadioGroup.Root
        value={selectedPlan}
        onValueChange={(value) => setSelectedPlan(value as string)}
      >
        <VStack gap="$75">
          <VStack gap="$25">
            <Text typography="body2">Basic Plan</Text>
            <Text typography="body3" style={{ color: "gray" }}>
              $10/month - Essential features
            </Text>
          </VStack>
          <Radio.Root value="basic">
            <Radio.Indicator />
          </Radio.Root>

          <VStack gap="$25">
            <Text typography="body2">Pro Plan</Text>
            <Text typography="body3" style={{ color: "gray" }}>
              $25/month - Advanced features
            </Text>
          </VStack>
          <Radio.Root value="pro">
            <Radio.Indicator />
          </Radio.Root>

          <VStack gap="$25">
            <Text typography="body2">Enterprise Plan</Text>
            <Text typography="body3" style={{ color: "gray" }}>
              $50/month - All features
            </Text>
          </VStack>
          <Radio.Root value="enterprise">
            <Radio.Indicator />
          </Radio.Root>
        </VStack>
      </RadioGroup.Root>

      {selectedPlan && <Text typography="body3">Selected plan: {selectedPlan}</Text>}

      <Text typography="heading6">Disabled Radio Group</Text>
      <RadioGroup.Root disabled>
        <VStack gap="$50">
          <Text typography="body2">Disabled Option 1</Text>
          <Radio.Root value="disabled1">
            <Radio.Indicator />
          </Radio.Root>

          <Text typography="body2">Disabled Option 2</Text>
          <Radio.Root value="disabled2">
            <Radio.Indicator />
          </Radio.Root>
        </VStack>
      </RadioGroup.Root>
    </VStack>
  );
};
