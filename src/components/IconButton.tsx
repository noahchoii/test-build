import { IconButton, HStack, Text, VStack } from "@vapor-ui/core";
import { HeartOutlineIcon, StarIcon, UserIcon } from "@vapor-ui/icons";

export const IconButtonTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <HStack>
        <IconButton aria-label="heart">
          <HeartOutlineIcon />
        </IconButton>
      </HStack>

      <Text typography="heading6">Size</Text>
      <HStack>
        <IconButton aria-label="star small" size="sm">
          <StarIcon />
        </IconButton>
        <IconButton aria-label="star medium" size="md">
          <StarIcon />
        </IconButton>
        <IconButton aria-label="star large" size="lg">
          <StarIcon />
        </IconButton>
        <IconButton aria-label="star extra large" size="xl">
          <StarIcon />
        </IconButton>
      </HStack>

      <Text typography="heading6">Color</Text>
      <HStack>
        <IconButton aria-label="primary" color="primary">
          <UserIcon />
        </IconButton>
        <IconButton aria-label="secondary" color="secondary">
          <UserIcon />
        </IconButton>
        <IconButton aria-label="success" color="success">
          <UserIcon />
        </IconButton>
        <IconButton aria-label="warning" color="warning">
          <UserIcon />
        </IconButton>
        <IconButton aria-label="danger" color="danger">
          <UserIcon />
        </IconButton>
        <IconButton aria-label="contrast" color="contrast">
          <UserIcon />
        </IconButton>
      </HStack>

      <Text typography="heading6">Variant</Text>
      <HStack>
        <IconButton aria-label="fill heart" variant="fill">
          <HeartOutlineIcon />
        </IconButton>
        <IconButton aria-label="outline heart" variant="outline">
          <HeartOutlineIcon />
        </IconButton>
        <IconButton aria-label="ghost heart" variant="ghost">
          <HeartOutlineIcon />
        </IconButton>
      </HStack>

      <Text typography="heading6">Render</Text>
      <HStack>
        <IconButton aria-label="anchor heart" render={<a href="#" />}>
          <HeartOutlineIcon />
        </IconButton>
      </HStack>
    </VStack>
  );
};
