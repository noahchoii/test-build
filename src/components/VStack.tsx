import { VStack, Text, HStack, Box } from "@vapor-ui/core";

export const VStackTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <VStack>
        <Box padding="$100" backgroundColor="lightblue">
          Item 1
        </Box>
        <Box padding="$100" backgroundColor="lightgreen">
          Item 2
        </Box>
        <Box padding="$100" backgroundColor="lightcoral">
          Item 3
        </Box>
      </VStack>

      <Text typography="heading6">Gap</Text>
      <HStack gap="$200">
        <VStack gap="$50">
          <Text typography="body2">Gap: $50</Text>
          <VStack gap="$50" style={{ border: "1px solid gray", padding: "$100" }}>
            <Box padding="$50" backgroundColor="lightblue">
              Item 1
            </Box>
            <Box padding="$50" backgroundColor="lightgreen">
              Item 2
            </Box>
            <Box padding="$50" backgroundColor="lightcoral">
              Item 3
            </Box>
          </VStack>
        </VStack>
        <VStack gap="$50">
          <Text typography="body2">Gap: $200</Text>
          <VStack gap="$200" style={{ border: "1px solid gray", padding: "$100" }}>
            <Box padding="$50" backgroundColor="lightblue">
              Item 1
            </Box>
            <Box padding="$50" backgroundColor="lightgreen">
              Item 2
            </Box>
            <Box padding="$50" backgroundColor="lightcoral">
              Item 3
            </Box>
          </VStack>
        </VStack>
      </HStack>

      <Text typography="heading6">Align Items</Text>
      <VStack gap="$50">
        <Text typography="body2">Align Items: flex-start</Text>
        <VStack
          alignItems="flex-start"
          style={{ border: "1px solid gray", width: "300px", padding: "$100" }}
        >
          <Box padding="$50" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$50" backgroundColor="lightgreen">
            Medium Length Item
          </Box>
          <Box padding="$50" backgroundColor="lightcoral">
            Very Long Item Text
          </Box>
        </VStack>
        <Text typography="body2">Align Items: center</Text>
        <VStack
          alignItems="center"
          style={{ border: "1px solid gray", width: "300px", padding: "$100" }}
        >
          <Box padding="$50" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$50" backgroundColor="lightgreen">
            Medium Length Item
          </Box>
          <Box padding="$50" backgroundColor="lightcoral">
            Very Long Item Text
          </Box>
        </VStack>
        <Text typography="body2">Align Items: flex-end</Text>
        <VStack
          alignItems="flex-end"
          style={{ border: "1px solid gray", width: "300px", padding: "$100" }}
        >
          <Box padding="$50" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$50" backgroundColor="lightgreen">
            Medium Length Item
          </Box>
          <Box padding="$50" backgroundColor="lightcoral">
            Very Long Item Text
          </Box>
        </VStack>
        <Text typography="body2">Align Items: stretch</Text>
        <VStack
          alignItems="stretch"
          style={{ border: "1px solid gray", width: "300px", padding: "$100" }}
        >
          <Box padding="$50" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$50" backgroundColor="lightgreen">
            Medium Length Item
          </Box>
          <Box padding="$50" backgroundColor="lightcoral">
            Very Long Item Text
          </Box>
        </VStack>
      </VStack>

      <Text typography="heading6">Justify Content</Text>
      <HStack gap="$200">
        <VStack gap="$50">
          <Text typography="body2">Justify Content: flex-start</Text>
          <VStack
            justifyContent="flex-start"
            style={{ border: "1px solid gray", height: "200px", padding: "$100" }}
          >
            <Box padding="$50" backgroundColor="lightblue">
              Item 1
            </Box>
            <Box padding="$50" backgroundColor="lightgreen">
              Item 2
            </Box>
            <Box padding="$50" backgroundColor="lightcoral">
              Item 3
            </Box>
          </VStack>
        </VStack>
        <VStack gap="$50">
          <Text typography="body2">Justify Content: center</Text>
          <VStack
            justifyContent="center"
            style={{ border: "1px solid gray", height: "200px", padding: "$100" }}
          >
            <Box padding="$50" backgroundColor="lightblue">
              Item 1
            </Box>
            <Box padding="$50" backgroundColor="lightgreen">
              Item 2
            </Box>
            <Box padding="$50" backgroundColor="lightcoral">
              Item 3
            </Box>
          </VStack>
        </VStack>
        <VStack gap="$50">
          <Text typography="body2">Justify Content: space-between</Text>
          <VStack
            justifyContent="space-between"
            style={{ border: "1px solid gray", height: "200px", padding: "$100" }}
          >
            <Box padding="$50" backgroundColor="lightblue">
              Item 1
            </Box>
            <Box padding="$50" backgroundColor="lightgreen">
              Item 2
            </Box>
            <Box padding="$50" backgroundColor="lightcoral">
              Item 3
            </Box>
          </VStack>
        </VStack>
      </HStack>

      <Text typography="heading6">Render</Text>
      <VStack
        render={<section />}
        gap="$100"
        style={{ border: "2px dashed gray", padding: "$100" }}
      >
        <Text typography="body2">This VStack is rendered as a section element</Text>
        <Box padding="$50" backgroundColor="lightblue">
          Section Item 1
        </Box>
        <Box padding="$50" backgroundColor="lightgreen">
          Section Item 2
        </Box>
        <Box padding="$50" backgroundColor="lightcoral">
          Section Item 3
        </Box>
      </VStack>
    </VStack>
  );
};
