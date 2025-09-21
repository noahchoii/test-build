import { HStack, Text, VStack, Box } from "@vapor-ui/core";

export const HStackTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <HStack>
        <Box padding="$100" backgroundColor="lightblue">
          Item 1
        </Box>
        <Box padding="$100" backgroundColor="lightgreen">
          Item 2
        </Box>
        <Box padding="$100" backgroundColor="lightcoral">
          Item 3
        </Box>
      </HStack>

      <Text typography="heading6">Gap</Text>
      <VStack gap="$50">
        <Text typography="body2">Gap: $50</Text>
        <HStack gap="$50">
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </HStack>
        <Text typography="body2">Gap: $200</Text>
        <HStack gap="$200">
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </HStack>
      </VStack>

      <Text typography="heading6">Align Items</Text>
      <VStack gap="$50">
        <Text typography="body2">Align Items: flex-start</Text>
        <HStack alignItems="flex-start" style={{ border: "1px solid gray", minHeight: "80px" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$200" backgroundColor="lightgreen">
            Tall Item
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Short
          </Box>
        </HStack>
        <Text typography="body2">Align Items: center</Text>
        <HStack alignItems="center" style={{ border: "1px solid gray", minHeight: "80px" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$200" backgroundColor="lightgreen">
            Tall Item
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Short
          </Box>
        </HStack>
        <Text typography="body2">Align Items: flex-end</Text>
        <HStack alignItems="flex-end" style={{ border: "1px solid gray", minHeight: "80px" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$200" backgroundColor="lightgreen">
            Tall Item
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Short
          </Box>
        </HStack>
      </VStack>

      <Text typography="heading6">Justify Content</Text>
      <VStack gap="$50">
        <Text typography="body2">Justify Content: flex-start</Text>
        <HStack justifyContent="flex-start" style={{ border: "1px solid gray", width: "100%" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </HStack>
        <Text typography="body2">Justify Content: center</Text>
        <HStack justifyContent="center" style={{ border: "1px solid gray", width: "100%" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </HStack>
        <Text typography="body2">Justify Content: space-between</Text>
        <HStack justifyContent="space-between" style={{ border: "1px solid gray", width: "100%" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </HStack>
        <Text typography="body2">Justify Content: space-around</Text>
        <HStack justifyContent="space-around" style={{ border: "1px solid gray", width: "100%" }}>
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </HStack>
      </VStack>

      <Text typography="heading6">Render</Text>
      <HStack render={<nav />} gap="$100">
        <Box padding="$100" backgroundColor="lightblue">
          Nav Item 1
        </Box>
        <Box padding="$100" backgroundColor="lightgreen">
          Nav Item 2
        </Box>
        <Box padding="$100" backgroundColor="lightcoral">
          Nav Item 3
        </Box>
      </HStack>
    </VStack>
  );
};
