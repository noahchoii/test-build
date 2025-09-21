import { Box, Text, VStack } from "@vapor-ui/core";

export const BoxTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <Box>Box 1</Box>
      <Text typography="heading6">Render</Text>
      <Box render={<a />}>Anchor Box</Box>
      <Box render={<button />}>Button Box</Box>
      <Text typography="heading6">Utility Properties</Text>
      <Box padding="$100" border="1px solid gray">
        padding
      </Box>
      <Box margin="$100" border="1px solid gray">
        margin
      </Box>
      <Box backgroundColor="$black" foregroundColor="$accent">
        asdf
      </Box>
    </VStack>
  );
};
