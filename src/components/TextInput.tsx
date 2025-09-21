import { TextInput, Text, VStack } from "@vapor-ui/core";
import { useState } from "react";

export const TextInputTest = () => {
  const [value, setValue] = useState("");

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic TextInput</Text>
      <TextInput placeholder="Enter text here" />

      <Text typography="heading6">Controlled TextInput</Text>
      <VStack gap="$50">
        <TextInput
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Controlled input"
        />
        <Text typography="body3">Current value: {value}</Text>
      </VStack>

      <Text typography="heading6">Input Types</Text>
      <VStack gap="$50">
        <TextInput type="email" placeholder="Email address" />
        <TextInput type="password" placeholder="Password" />
        <TextInput type="url" placeholder="Website URL" />
        <TextInput type="tel" placeholder="Phone number" />
        <TextInput type="search" placeholder="Search" />
      </VStack>

      <Text typography="heading6">Input Sizes</Text>
      <VStack gap="$50">
        <TextInput size="sm" placeholder="Small input" />
        <TextInput size="md" placeholder="Medium input (default)" />
        <TextInput size="lg" placeholder="Large input" />
      </VStack>

      <Text typography="heading6">Input States</Text>
      <VStack gap="$50">
        <TextInput placeholder="Normal state" />
        <TextInput disabled placeholder="Disabled input" />
        <TextInput invalid placeholder="Invalid input" />
        <TextInput required placeholder="Required input" />
        <TextInput readOnly value="Read-only input" />
      </VStack>

      <Text typography="heading6">Input with Max Length</Text>
      <TextInput maxLength={20} placeholder="Max 20 characters" />

      <Text typography="heading6">Input with Default Value</Text>
      <TextInput defaultValue="Default text" placeholder="This has default value" />
    </VStack>
  );
};
