import { Menu, IconButton, HStack, Text, VStack, Button } from "@vapor-ui/core";
import { HeartOutlineIcon } from "@vapor-ui/icons";

export const MenuTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default Menu</Text>
      <HStack>
        <Menu.Root>
          <Menu.Trigger render={<Button />}>
            Menu Trigger
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item>Profile</Menu.Item>
            <Menu.Item>Settings</Menu.Item>
            <Menu.Item>Logout</Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </HStack>
      
      <Text typography="heading6">With Icon Button Trigger</Text>
      <HStack>
        <Menu.Root>
          <Menu.Trigger render={<IconButton aria-label="options" />}>
            <HeartOutlineIcon />
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item>Edit</Menu.Item>
            <Menu.Item>Copy</Menu.Item>
            <Menu.Item>Delete</Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </HStack>
      
      <Text typography="heading6">With Separators</Text>
      <HStack>
        <Menu.Root>
          <Menu.Trigger render={<Button variant="outline" />}>
            Actions
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item>Edit Profile</Menu.Item>
            <Menu.Item>Change Password</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Preferences</Menu.Item>
            <Menu.Item>Account Settings</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Sign Out</Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </HStack>
      
      <Text typography="heading6">With Disabled Items</Text>
      <HStack>
        <Menu.Root>
          <Menu.Trigger render={<Button color="secondary" />}>
            File Menu
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item>New File</Menu.Item>
            <Menu.Item>Open File</Menu.Item>
            <Menu.Item disabled>Recent Files</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Save</Menu.Item>
            <Menu.Item disabled>Save As</Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </HStack>
    </VStack>
  );
};