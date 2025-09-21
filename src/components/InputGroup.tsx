import { InputGroup, TextInput, Text, VStack } from "@vapor-ui/core";

export const InputGroupTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Input Group</Text>
      <InputGroup.Root>
        {/* <InputGroup.Addon>
          <SearchOutlineIcon />
        </InputGroup.Addon> */}
        <TextInput placeholder="Search..." />
      </InputGroup.Root>

      <Text typography="heading6">Input Group with Both Addons</Text>
      <InputGroup.Root>
        {/* <InputGroup.Addon>
          <UserIcon />
        </InputGroup.Addon> */}
        <TextInput placeholder="Username" />
        {/* <InputGroup.Addon>
          <Text typography="body3">@example.com</Text>
        </InputGroup.Addon> */}
      </InputGroup.Root>

      <Text typography="heading6">Input Group with Button Addon</Text>
      <InputGroup.Root>
        <TextInput placeholder="Enter message" />
        {/* <InputGroup.Addon>
          <Button size="sm">Send</Button>
        </InputGroup.Addon> */}
      </InputGroup.Root>

      <Text typography="heading6">Input Group Sizes</Text>
      <VStack gap="$50">
        <InputGroup.Root>
          {/* <InputGroup.Addon>
            <SearchOutlineIcon />
          </InputGroup.Addon> */}
          <TextInput placeholder="Small input group" size="sm" />
        </InputGroup.Root>

        <InputGroup.Root>
          {/* <InputGroup.Addon>
            <SearchOutlineIcon />
          </InputGroup.Addon> */}
          <TextInput placeholder="Medium input group" size="md" />
        </InputGroup.Root>

        <InputGroup.Root>
          {/* <InputGroup.Addon>
            <SearchOutlineIcon />
          </InputGroup.Addon> */}
          <TextInput placeholder="Large input group" size="lg" />
        </InputGroup.Root>
      </VStack>

      <Text typography="heading6">Input Group States</Text>
      <VStack gap="$50">
        <InputGroup.Root>
          {/* <InputGroup.Addon>
            <SearchOutlineIcon />
          </InputGroup.Addon> */}
          <TextInput placeholder="Normal state" />
        </InputGroup.Root>

        <InputGroup.Root>
          {/* <InputGroup.Addon>
            <SearchOutlineIcon />
          </InputGroup.Addon> */}
          <TextInput placeholder="Disabled state" disabled />
        </InputGroup.Root>

        <InputGroup.Root>
          {/* <InputGroup.Addon>
            <SearchOutlineIcon />
          </InputGroup.Addon> */}
          <TextInput placeholder="Invalid state" invalid />
        </InputGroup.Root>
      </VStack>
    </VStack>
  );
};
