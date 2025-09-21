import { Popover, Text, VStack, HStack, Button, TextInput } from "@vapor-ui/core";
import { InfoCircleOutlineIcon, SettingIcon } from "@vapor-ui/icons";
import { useState } from "react";

export const PopoverTest = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Popover</Text>
      <Popover.Root open={open1} onOpenChange={setOpen1}>
        <Popover.Trigger render={<Button variant="outline" />}>
          <HStack gap="$50" alignItems="center">
            <InfoCircleOutlineIcon />
            <Text>Show Info</Text>
          </HStack>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content>
            <VStack gap="$75" style={{ padding: "$100", maxWidth: "300px" }}>
              <Text typography="heading6">Information</Text>
              <Text typography="body3">
                This is a popover with some helpful information. Popovers are great for showing
                additional context or actions without navigating away from the current page.
              </Text>
              {/* <Popover.Close render={<Button size="sm" />}>Got it</Popover.Close> */}
            </VStack>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      <Text typography="heading6">Popover with Form</Text>
      <Popover.Root open={open2} onOpenChange={setOpen2}>
        <Popover.Trigger render={<Button />}>
          <HStack gap="$50" alignItems="center">
            <SettingIcon />
            <Text>Settings</Text>
          </HStack>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content>
            <VStack gap="$100" style={{ padding: "$150", minWidth: "250px" }}>
              <VStack gap="$50">
                <Text typography="heading6">Quick Settings</Text>
                <Text typography="body3">Update your preferences</Text>
              </VStack>

              <VStack gap="$75">
                <VStack gap="$25">
                  <Text typography="body3">Display Name</Text>
                  <TextInput placeholder="Enter your name" size="sm" />
                </VStack>

                <VStack gap="$25">
                  <Text typography="body3">Email</Text>
                  <TextInput type="email" placeholder="Enter your email" size="sm" />
                </VStack>
              </VStack>

              <HStack gap="$50" justifyContent="flex-end">
                {/* <Popover.Close render={<Button variant="outline" size="sm" />}>
                  Cancel
                </Popover.Close>
                <Popover.Close render={<Button size="sm" />}>Save</Popover.Close> */}
              </HStack>
            </VStack>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      <Text typography="heading6">Popover Positions</Text>
      <HStack gap="$100" justifyContent="center" style={{ padding: "$200" }}>
        <Popover.Root>
          <Popover.Trigger render={<Button variant="outline" size="sm" />}>Top</Popover.Trigger>
          <Popover.Portal>
            {/* <Popover.Content side="top"> */}
            <Popover.Content>
              <div style={{ padding: "$75" }}>
                <Text typography="body3">Popover on top</Text>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        <Popover.Root>
          <Popover.Trigger render={<Button variant="outline" size="sm" />}>Right</Popover.Trigger>
          <Popover.Portal>
            {/* <Popover.Content side="right"> */}
            <Popover.Content>
              <div style={{ padding: "$75" }}>
                <Text typography="body3">Popover on right</Text>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        <Popover.Root>
          <Popover.Trigger render={<Button variant="outline" size="sm" />}>Bottom</Popover.Trigger>
          <Popover.Portal>
            {/* <Popover.Content side="bottom"> */}
            <Popover.Content>
              <div style={{ padding: "$75" }}>
                <Text typography="body3">Popover on bottom</Text>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>

        <Popover.Root>
          <Popover.Trigger render={<Button variant="outline" size="sm" />}>Left</Popover.Trigger>
          <Popover.Portal>
            {/* <Popover.Content side="left"> */}
            <Popover.Content>
              <div style={{ padding: "$75" }}>
                <Text typography="body3">Popover on left</Text>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </HStack>
    </VStack>
  );
};
