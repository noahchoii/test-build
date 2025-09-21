import { Checkbox, Text, VStack, HStack } from "@vapor-ui/core";
import { useState } from "react";

export const CheckboxTest = () => {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [checked3, setChecked3] = useState(false);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Checkbox</Text>
      <VStack gap="$50">
        <Text typography="body2">Basic checkbox</Text>
        <Checkbox.Root>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Text typography="body2">Checked by default</Text>
        <Checkbox.Root defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Controlled Checkbox</Text>
      <VStack gap="$50">
        <Text typography="body2">
          Controlled checkbox (currently {checked1 ? "checked" : "unchecked"})
        </Text>
        <Checkbox.Root checked={checked1} onCheckedChange={setChecked1}>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Text typography="body2">
          Another controlled checkbox (currently {checked2 ? "checked" : "unchecked"})
        </Text>
        <Checkbox.Root checked={checked2} onCheckedChange={setChecked2}>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Disabled Checkbox</Text>
      <VStack gap="$50">
        <Text typography="body2">Disabled unchecked</Text>
        <Checkbox.Root disabled>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Text typography="body2">Disabled checked</Text>
        <Checkbox.Root disabled defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Checkbox Sizes</Text>
      <VStack gap="$50">
        <Text typography="body2">Medium checkbox (default)</Text>
        <Checkbox.Root size="md">
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Text typography="body1">Large checkbox</Text>
        <Checkbox.Root size="lg">
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Indeterminate State</Text>
      <VStack gap="$50">
        <Text typography="body2">Indeterminate checkbox</Text>
        <Checkbox.Root indeterminate>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Invalid State</Text>
      <VStack gap="$50">
        <Text typography="body2" style={{ color: "#dc3545" }}>
          Invalid checkbox
        </Text>
        <Checkbox.Root invalid>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Checkbox Groups</Text>
      <VStack gap="$100">
        <Text typography="subtitle2">Select your preferences:</Text>
        <VStack gap="$50">
          <Text typography="body2">Email notifications</Text>
          <Checkbox.Root>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <Text typography="body2">SMS notifications</Text>
          <Checkbox.Root>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <Text typography="body2">Push notifications</Text>
          <Checkbox.Root>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <Text typography="body2">Newsletter subscription</Text>
          <Checkbox.Root defaultChecked>
            <Checkbox.Indicator />
          </Checkbox.Root>
        </VStack>
      </VStack>

      <Text typography="heading6">Checkbox with Custom Layout</Text>
      <VStack gap="$50">
        <HStack gap="$100" alignItems="flex-start">
          <Checkbox.Root checked={checked3} onCheckedChange={setChecked3}>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <VStack gap="$25">
            <Text typography="body2">Terms and Conditions</Text>
            <Text typography="body3" style={{ color: "#666" }}>
              I agree to the terms and conditions and privacy policy. This is a longer description
              that explains what the user is agreeing to.
            </Text>
          </VStack>
        </HStack>
      </VStack>

      <Text typography="heading6">Required Checkbox</Text>
      <VStack gap="$50">
        <Text typography="body2">I accept the terms and conditions *</Text>
        <Checkbox.Root required>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Checkbox with Name and Value</Text>
      <VStack gap="$50">
        <Text typography="body2">Subscribe to newsletter</Text>
        <Checkbox.Root name="newsletter" value="yes">
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Text typography="body2">Accept terms and conditions</Text>
        <Checkbox.Root name="terms" value="accepted" defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </VStack>

      <Text typography="heading6">Complex Checkbox Example</Text>
      <VStack gap="$100" style={{ border: "1px solid #ddd", padding: "$150", borderRadius: "8px" }}>
        <Text typography="subtitle1">Account Settings</Text>
        <VStack gap="$50">
          <VStack gap="$25">
            <Text typography="body1">Enable notifications</Text>
            <Text typography="body3" style={{ color: "#666" }}>
              Receive email and push notifications about your account activity
            </Text>
          </VStack>
          <Checkbox.Root size="lg" defaultChecked>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <VStack gap="$25">
            <Text typography="body1">Marketing communications</Text>
            <Text typography="body3" style={{ color: "#666" }}>
              Receive promotional emails and special offers
            </Text>
          </VStack>
          <Checkbox.Root size="lg">
            <Checkbox.Indicator />
          </Checkbox.Root>
          <VStack gap="$25">
            <Text typography="body1">Data sharing (Required)</Text>
            <Text typography="body3" style={{ color: "#dc3545" }}>
              You must agree to data sharing to continue
            </Text>
          </VStack>
          <Checkbox.Root size="lg" invalid>
            <Checkbox.Indicator />
          </Checkbox.Root>
        </VStack>
      </VStack>
    </VStack>
  );
};
