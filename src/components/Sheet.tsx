import { Sheet, Text, VStack, HStack, Button, TextInput } from "@vapor-ui/core";
import { CloseOutlineIcon, MenuOutlineIcon } from "@vapor-ui/icons";
import { useState } from "react";

export const SheetTest = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Sheet (Right Side)</Text>
      <Sheet.Root open={open1} onOpenChange={setOpen1}>
        <Sheet.Trigger render={<Button />}>
          <HStack gap="$50" alignItems="center">
            <MenuOutlineIcon />
            <Text>Open Sheet</Text>
          </HStack>
        </Sheet.Trigger>
        <Sheet.Portal>
          <Sheet.Overlay />
          <Sheet.Content>
            <VStack gap="$100" style={{ padding: "$150", height: "100%" }}>
              <HStack justifyContent="space-between" alignItems="center">
                <Text typography="heading5">Settings</Text>
                <Sheet.Close render={<Button variant="ghost" size="sm" />}>
                  <CloseOutlineIcon />
                </Sheet.Close>
              </HStack>

              <VStack gap="$75" style={{ flex: 1 }}>
                <VStack gap="$50">
                  <Text typography="body2">User Preferences</Text>
                  <VStack gap="$25">
                    <Text typography="body3">Theme</Text>
                    <select
                      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                    >
                      <option>Light</option>
                      <option>Dark</option>
                      <option>Auto</option>
                    </select>
                  </VStack>

                  <VStack gap="$25">
                    <Text typography="body3">Language</Text>
                    <select
                      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                    >
                      <option>English</option>
                      <option>Korean</option>
                      <option>Japanese</option>
                    </select>
                  </VStack>
                </VStack>

                <VStack gap="$50">
                  <Text typography="body2">Account Settings</Text>
                  <VStack gap="$25">
                    <Text typography="body3">Email</Text>
                    <TextInput defaultValue="user@example.com" />
                  </VStack>

                  <VStack gap="$25">
                    <Text typography="body3">Display Name</Text>
                    <TextInput defaultValue="John Doe" />
                  </VStack>
                </VStack>
              </VStack>

              <HStack gap="$50" justifyContent="flex-end">
                <Sheet.Close render={<Button variant="outline" />}>Cancel</Sheet.Close>
                <Button>Save Changes</Button>
              </HStack>
            </VStack>
          </Sheet.Content>
        </Sheet.Portal>
      </Sheet.Root>

      <Text typography="heading6">Sheet from Left</Text>
      <Sheet.Root open={open2} onOpenChange={setOpen2}>
        <Sheet.Trigger render={<Button variant="outline" />}>Navigation</Sheet.Trigger>
        <Sheet.Portal>
          <Sheet.Overlay />
          <Sheet.Content>
            <VStack gap="$100" style={{ padding: "$150", height: "100%", width: "300px" }}>
              <HStack justifyContent="space-between" alignItems="center">
                <Text typography="heading5">Navigation</Text>
                <Sheet.Close render={<Button variant="ghost" size="sm" />}>
                  <CloseOutlineIcon />
                </Sheet.Close>
              </HStack>

              <VStack gap="$25">
                <Button variant="ghost" style={{ justifyContent: "flex-start", width: "100%" }}>
                  Dashboard
                </Button>
                <Button variant="ghost" style={{ justifyContent: "flex-start", width: "100%" }}>
                  Projects
                </Button>
                <Button variant="ghost" style={{ justifyContent: "flex-start", width: "100%" }}>
                  Teams
                </Button>
                <Button variant="ghost" style={{ justifyContent: "flex-start", width: "100%" }}>
                  Settings
                </Button>
                <Button variant="ghost" style={{ justifyContent: "flex-start", width: "100%" }}>
                  Help
                </Button>
              </VStack>
            </VStack>
          </Sheet.Content>
        </Sheet.Portal>
      </Sheet.Root>

      <Text typography="heading6">Sheet from Bottom</Text>
      <Sheet.Root open={open3} onOpenChange={setOpen3}>
        <Sheet.Trigger render={<Button color="secondary" />}>More Options</Sheet.Trigger>
        <Sheet.Portal>
          <Sheet.Overlay />
          <Sheet.Content>
            <VStack gap="$100" style={{ padding: "$150" }}>
              <HStack justifyContent="space-between" alignItems="center">
                <Text typography="heading5">Quick Actions</Text>
                <Sheet.Close render={<Button variant="ghost" size="sm" />}>
                  <CloseOutlineIcon />
                </Sheet.Close>
              </HStack>

              <VStack gap="$75">
                <HStack gap="$100">
                  <Button style={{ flex: 1 }}>Create New</Button>
                  <Button style={{ flex: 1 }}>Import</Button>
                  <Button style={{ flex: 1 }}>Export</Button>
                </HStack>

                <HStack gap="$100">
                  <Button variant="outline" style={{ flex: 1 }}>
                    Share
                  </Button>
                  <Button variant="outline" style={{ flex: 1 }}>
                    Copy Link
                  </Button>
                  <Button variant="outline" style={{ flex: 1 }}>
                    Archive
                  </Button>
                </HStack>
              </VStack>
            </VStack>
          </Sheet.Content>
        </Sheet.Portal>
      </Sheet.Root>
    </VStack>
  );
};
