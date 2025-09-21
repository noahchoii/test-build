import { Tooltip, Text, VStack, HStack, Button, IconButton } from "@vapor-ui/core";
import { InfoCircleOutlineIcon, HelpIcon, SettingIcon, FileDeleteIcon } from "@vapor-ui/icons";

export const TooltipTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Tooltip</Text>
      <HStack gap="$100">
        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="outline" />}>Hover me</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">This is a helpful tooltip</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger render={<Button />}>
            <HStack gap="$50" alignItems="center">
              <InfoCircleOutlineIcon />
              <Text>Info</Text>
            </HStack>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Click to view more information</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </HStack>

      <Text typography="heading6">Icon Button Tooltips</Text>
      <HStack gap="$100">
        <Tooltip.Root>
          <Tooltip.Trigger render={<IconButton aria-label="test" variant="outline" />}>
            <InfoCircleOutlineIcon />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Get help and information</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger render={<IconButton aria-label="test" variant="outline" />}>
            <SettingIcon />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Open settings panel</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger render={<IconButton aria-label="test" color="danger" />}>
            <FileDeleteIcon />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Delete this item permanently</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </HStack>

      <Text typography="heading6">Tooltip Positions</Text>
      <VStack gap="$100" alignItems="center" style={{ padding: "$200" }}>
        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="outline" size="sm" />}>Top</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Tooltip on top</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        <HStack gap="$200" alignItems="center">
          <Tooltip.Root>
            <Tooltip.Trigger render={<Button variant="outline" size="sm" />}>Left</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content>
                <Text typography="body3">Tooltip on left</Text>
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          <Tooltip.Root>
            <Tooltip.Trigger render={<Button variant="outline" size="sm" />}>Right</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content>
                <Text typography="body3">Tooltip on right</Text>
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </HStack>

        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="outline" size="sm" />}>Bottom</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Tooltip on bottom</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </VStack>

      <Text typography="heading6">Rich Content Tooltip</Text>
      <Tooltip.Root>
        <Tooltip.Trigger render={<Button />}>
          <HStack gap="$50" alignItems="center">
            <HelpIcon />
            <Text>Rich Tooltip</Text>
          </HStack>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content>
            <VStack gap="$50" style={{ maxWidth: "200px" }}>
              <Text typography="body3" style={{ fontWeight: "bold" }}>
                Pro Tip
              </Text>
              <Text typography="body3">
                You can use keyboard shortcuts to speed up your workflow. Press Ctrl+K to open the
                command palette.
              </Text>
            </VStack>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>

      <Text typography="heading6">Disabled Element with Tooltip</Text>
      <Tooltip.Root>
        <Tooltip.Trigger render={<Button disabled />}>Disabled Button</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content>
            <Text typography="body3">
              This button is disabled because you don't have permission
            </Text>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>

      <Text typography="heading6">Tooltip Delay Examples</Text>
      <HStack gap="$100">
        <Tooltip.Root delay={100}>
          <Tooltip.Trigger render={<Button variant="outline" />}>Fast (100ms)</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Fast appearing tooltip</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root delay={1000}>
          <Tooltip.Trigger render={<Button variant="outline" />}>Slow (1000ms)</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content>
              <Text typography="body3">Slow appearing tooltip</Text>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </HStack>

      <Text typography="heading6">Always Visible Tooltip</Text>
      <Tooltip.Root open>
        <Tooltip.Trigger render={<Button variant="outline" />}>Always Visible</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content>
            <Text typography="body3">This tooltip is always shown</Text>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </VStack>
  );
};
