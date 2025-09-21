import { Switch, Text, VStack, HStack } from "@vapor-ui/core";
import { useState } from "react";

export const SwitchTest = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Switch</Text>
      <HStack gap="$100" alignItems="center">
        <Switch.Root checked={isEnabled} onCheckedChange={setIsEnabled}>
          <Switch.Thumb />
        </Switch.Root>
        <Text typography="body2">Enable notifications</Text>
      </HStack>

      <Text typography="body3">Status: {isEnabled ? "Enabled" : "Disabled"}</Text>

      <Text typography="heading6">Switch with Labels</Text>
      <VStack gap="$75">
        <HStack gap="$100" alignItems="center">
          <Switch.Root checked={notifications} onCheckedChange={setNotifications}>
            <Switch.Thumb />
          </Switch.Root>
          <VStack gap="$25">
            <Text typography="body2">Push Notifications</Text>
            <Text typography="body3" style={{ color: "gray" }}>
              Receive notifications on your device
            </Text>
          </VStack>
        </HStack>

        <HStack gap="$100" alignItems="center">
          <Switch.Root checked={darkMode} onCheckedChange={setDarkMode}>
            <Switch.Thumb />
          </Switch.Root>
          <VStack gap="$25">
            <Text typography="body2">Dark Mode</Text>
            <Text typography="body3" style={{ color: "gray" }}>
              Use dark theme for the interface
            </Text>
          </VStack>
        </HStack>

        <HStack gap="$100" alignItems="center">
          <Switch.Root checked={autoSave} onCheckedChange={setAutoSave}>
            <Switch.Thumb />
          </Switch.Root>
          <VStack gap="$25">
            <Text typography="body2">Auto Save</Text>
            <Text typography="body3" style={{ color: "gray" }}>
              Automatically save your changes
            </Text>
          </VStack>
        </HStack>
      </VStack>

      <Text typography="heading6">Switch Sizes</Text>
      <VStack gap="$50">
        <HStack gap="$100" alignItems="center">
          <Switch.Root size="sm">
            <Switch.Thumb />
          </Switch.Root>
          <Text typography="body2">Small switch</Text>
        </HStack>

        <HStack gap="$100" alignItems="center">
          <Switch.Root size="md">
            <Switch.Thumb />
          </Switch.Root>
          <Text typography="body2">Medium switch (default)</Text>
        </HStack>

        <HStack gap="$100" alignItems="center">
          <Switch.Root size="lg">
            <Switch.Thumb />
          </Switch.Root>
          <Text typography="body2">Large switch</Text>
        </HStack>
      </VStack>

      <Text typography="heading6">Switch States</Text>
      <VStack gap="$50">
        <HStack gap="$100" alignItems="center">
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          <Text typography="body2">Normal switch</Text>
        </HStack>

        <HStack gap="$100" alignItems="center">
          <Switch.Root disabled>
            <Switch.Thumb />
          </Switch.Root>
          <Text typography="body2">Disabled switch</Text>
        </HStack>

        <HStack gap="$100" alignItems="center">
          <Switch.Root disabled checked>
            <Switch.Thumb />
          </Switch.Root>
          <Text typography="body2">Disabled & checked switch</Text>
        </HStack>
      </VStack>

      <Text typography="heading6">Settings Panel Example</Text>
      <VStack
        gap="$100"
        style={{ padding: "$150", border: "1px solid #e0e0e0", borderRadius: "8px" }}
      >
        <Text typography="heading6">App Settings</Text>

        <VStack gap="$75">
          <HStack gap="$100" alignItems="center" justifyContent="space-between">
            <Text typography="body2">Notifications</Text>
            <Switch.Root checked={notifications} onCheckedChange={setNotifications}>
              <Switch.Thumb />
            </Switch.Root>
          </HStack>

          <HStack gap="$100" alignItems="center" justifyContent="space-between">
            <Text typography="body2">Dark Mode</Text>
            <Switch.Root checked={darkMode} onCheckedChange={setDarkMode}>
              <Switch.Thumb />
            </Switch.Root>
          </HStack>

          <HStack gap="$100" alignItems="center" justifyContent="space-between">
            <Text typography="body2">Auto Save</Text>
            <Switch.Root checked={autoSave} onCheckedChange={setAutoSave}>
              <Switch.Thumb />
            </Switch.Root>
          </HStack>
        </VStack>
      </VStack>
    </VStack>
  );
};
