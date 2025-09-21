import { Dialog, Text, VStack, HStack, Button } from "@vapor-ui/core";
import { useState } from "react";

export const DialogTest = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Dialog</Text>
      <Dialog.Root open={open1} onOpenChange={setOpen1}>
        <Dialog.Trigger render={<Button />}>Open Basic Dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Dialog Title</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Text typography="body2">
                This is a basic dialog example. Dialogs are useful for displaying important
                information or getting user confirmation.
              </Text>
            </Dialog.Body>
            <Dialog.Footer>
              <HStack gap="$100" justifyContent="flex-end">
                <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
                <Dialog.Close render={<Button />}>Confirm</Dialog.Close>
              </HStack>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Text typography="heading6">Confirmation Dialog</Text>
      <Dialog.Root open={open2} onOpenChange={setOpen2}>
        <Dialog.Trigger render={<Button color="danger" />}>Delete Item</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Confirm Deletion</Dialog.Title>
              <Dialog.Description>
                Are you sure you want to delete this item? This action cannot be undone.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Footer>
              <HStack gap="$100" justifyContent="flex-end">
                <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
                <Dialog.Close render={<Button color="danger" />}>Delete</Dialog.Close>
              </HStack>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </VStack>
  );
};
