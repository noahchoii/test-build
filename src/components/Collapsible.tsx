import { Collapsible, Text, VStack, HStack, Button } from "@vapor-ui/core";
import { ChevronDownOutlineIcon, ChevronRightOutlineIcon } from "@vapor-ui/icons";
import { useState } from "react";

export const CollapsibleTest = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(true);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Collapsible</Text>
      <Collapsible.Root>
        <Collapsible.Trigger render={<Button variant="outline" />}>
          Toggle Content
          <ChevronDownOutlineIcon />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <VStack gap="$50" style={{ padding: "$100", border: "1px solid #ddd", marginTop: "$50" }}>
            <Text typography="body2">
              This content can be collapsed and expanded. Click the trigger button to toggle
              visibility.
            </Text>
            <Text typography="body3">
              Perfect for FAQ sections, detailed descriptions, or any content that should be hidden
              by default.
            </Text>
          </VStack>
        </Collapsible.Panel>
      </Collapsible.Root>

      <Text typography="heading6">Controlled Collapsible</Text>
      <Collapsible.Root open={open1} onOpenChange={setOpen1}>
        <Collapsible.Trigger render={<Button variant="ghost" />}>
          {open1 ? <ChevronDownOutlineIcon /> : <ChevronRightOutlineIcon />}
          Controlled Collapsible (Currently {open1 ? "Open" : "Closed"})
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <VStack
            gap="$100"
            style={{ padding: "$100", backgroundColor: "#f8f9fa", marginTop: "$50" }}
          >
            <Text typography="body2">
              This collapsible is controlled by external state. You can manage its open/closed state
              programmatically.
            </Text>
            <Button size="sm" onClick={() => setOpen1(!open1)}>
              Toggle from Inside
            </Button>
          </VStack>
        </Collapsible.Panel>
      </Collapsible.Root>

      <Text typography="heading6">Default Open</Text>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger render={<Button variant="outline" />}>
          Default Open Collapsible
          <ChevronDownOutlineIcon />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <VStack
            gap="$50"
            style={{ padding: "$100", border: "1px solid #28a745", marginTop: "$50" }}
          >
            <Text typography="body2">This collapsible starts in an open state by default.</Text>
            <Text typography="body3">
              Use defaultOpen when you want the content to be visible initially.
            </Text>
          </VStack>
        </Collapsible.Panel>
      </Collapsible.Root>

      <Text typography="heading6">Disabled Collapsible</Text>
      <Collapsible.Root disabled>
        <Collapsible.Trigger render={<Button variant="outline" disabled />}>
          Disabled Collapsible
          <ChevronDownOutlineIcon />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <VStack gap="$50" style={{ padding: "$100", border: "1px solid #ddd", marginTop: "$50" }}>
            <Text typography="body2">
              This content cannot be toggled because the collapsible is disabled.
            </Text>
          </VStack>
        </Collapsible.Panel>
      </Collapsible.Root>

      <Text typography="heading6">Nested Collapsibles</Text>
      <Collapsible.Root>
        <Collapsible.Trigger render={<Button variant="outline" />}>
          Parent Section
          <ChevronDownOutlineIcon />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <VStack
            gap="$100"
            style={{ padding: "$100", border: "1px solid #007acc", marginTop: "$50" }}
          >
            <Text typography="body2">This is the parent collapsible content.</Text>

            <Collapsible.Root>
              <Collapsible.Trigger render={<Button size="sm" variant="ghost" />}>
                <ChevronRightOutlineIcon />
                Child Section 1
              </Collapsible.Trigger>
              <Collapsible.Panel>
                <VStack
                  gap="$50"
                  style={{ padding: "$75", backgroundColor: "#e3f2fd", marginTop: "$50" }}
                >
                  <Text typography="body3">Nested collapsible content 1</Text>
                </VStack>
              </Collapsible.Panel>
            </Collapsible.Root>

            <Collapsible.Root>
              <Collapsible.Trigger render={<Button size="sm" variant="ghost" />}>
                <ChevronRightOutlineIcon />
                Child Section 2
              </Collapsible.Trigger>
              <Collapsible.Panel>
                <VStack
                  gap="$50"
                  style={{ padding: "$75", backgroundColor: "#e8f5e8", marginTop: "$50" }}
                >
                  <Text typography="body3">Nested collapsible content 2</Text>
                </VStack>
              </Collapsible.Panel>
            </Collapsible.Root>
          </VStack>
        </Collapsible.Panel>
      </Collapsible.Root>

      <Text typography="heading6">FAQ Style Collapsibles</Text>
      <VStack gap="$75">
        <Collapsible.Root>
          <Collapsible.Trigger
            render={<Button variant="ghost" />}
            style={{ justifyContent: "space-between", width: "100%", padding: "$100" }}
          >
            <Text typography="subtitle2">What is a collapsible component?</Text>
            <ChevronDownOutlineIcon />
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <VStack gap="$50" style={{ padding: "$100", backgroundColor: "#f8f9fa" }}>
              <Text typography="body2">
                A collapsible component allows you to show and hide content sections. It's commonly
                used for FAQs, navigation menus, and content organization.
              </Text>
            </VStack>
          </Collapsible.Panel>
        </Collapsible.Root>

        <Collapsible.Root>
          <Collapsible.Trigger
            render={<Button variant="ghost" />}
            style={{ justifyContent: "space-between", width: "100%", padding: "$100" }}
          >
            <Text typography="subtitle2">How do I use the collapsible?</Text>
            <ChevronDownOutlineIcon />
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <VStack gap="$50" style={{ padding: "$100", backgroundColor: "#f8f9fa" }}>
              <Text typography="body2">
                Simply wrap your content in Collapsible.Panel and add a Collapsible.Trigger. The
                component handles the show/hide logic automatically.
              </Text>
            </VStack>
          </Collapsible.Panel>
        </Collapsible.Root>

        <Collapsible.Root>
          <Collapsible.Trigger
            render={<Button variant="ghost" />}
            style={{ justifyContent: "space-between", width: "100%", padding: "$100" }}
          >
            <Text typography="subtitle2">Can I customize the animation?</Text>
            <ChevronDownOutlineIcon />
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <VStack gap="$50" style={{ padding: "$100", backgroundColor: "#f8f9fa" }}>
              <Text typography="body2">
                Yes! You can customize the animation timing and easing through CSS or by using the
                component's animation props if available.
              </Text>
            </VStack>
          </Collapsible.Panel>
        </Collapsible.Root>
      </VStack>

      <Text typography="heading6">Complex Content Example</Text>
      <Collapsible.Root open={open2} onOpenChange={setOpen2}>
        <Collapsible.Trigger
          render={<Button variant="outline" />}
          style={{ width: "100%", justifyContent: "space-between" }}
        >
          <Text typography="heading6">Advanced Settings</Text>
          {open2 ? <ChevronDownOutlineIcon /> : <ChevronRightOutlineIcon />}
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <VStack
            gap="$150"
            style={{ padding: "$150", border: "2px solid #ddd", marginTop: "$50" }}
          >
            <HStack gap="$200">
              <VStack gap="$75">
                <Text typography="subtitle2">Display Options</Text>
                <Text typography="body3">• Theme selection</Text>
                <Text typography="body3">• Layout preferences</Text>
                <Text typography="body3">• Color scheme</Text>
              </VStack>
              <VStack gap="$75">
                <Text typography="subtitle2">Performance</Text>
                <Text typography="body3">• Cache settings</Text>
                <Text typography="body3">• Memory usage</Text>
                <Text typography="body3">• Network optimization</Text>
              </VStack>
            </HStack>
            <HStack gap="$100">
              <Button size="sm" variant="outline">
                Reset to Defaults
              </Button>
              <Button size="sm">Apply Changes</Button>
            </HStack>
          </VStack>
        </Collapsible.Panel>
      </Collapsible.Root>
    </VStack>
  );
};
