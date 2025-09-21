import { Badge, HStack, Text, VStack } from "@vapor-ui/core";

export const BadgeTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Size</Text>
      <HStack>
        <Badge size="sm">asdf</Badge>
        <Badge size="md">asdf</Badge>
        <Badge size="lg">asdf</Badge>
      </HStack>
      <Text typography="heading6">Color</Text>
      <HStack>
        <Badge color="primary">asdf</Badge>
        <Badge color="success">asdf</Badge>
        <Badge color="hint">asdf</Badge>
        <Badge color="danger">asdf</Badge>
        <Badge color="contrast">asdf</Badge>
        <Badge color="warning">asdf</Badge>
      </HStack>
      <Text typography="heading6">Render</Text>
      <HStack>
        <Badge render={<button />}>asdf</Badge>
      </HStack>
    </VStack>
  );
};
