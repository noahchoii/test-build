import { Flex, Text, VStack, Box } from "@vapor-ui/core";

export const FlexTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Flex</Text>
      <Flex>
        <Box padding="$100" backgroundColor="lightblue">
          Item 1
        </Box>
        <Box padding="$100" backgroundColor="lightgreen">
          Item 2
        </Box>
        <Box padding="$100" backgroundColor="lightcoral">
          Item 3
        </Box>
      </Flex>

      <Text typography="heading6">Flex Direction</Text>
      <VStack gap="$50">
        <Text typography="body3">Row (default):</Text>
        <Flex flexDirection="row">
          <Box padding="$75" backgroundColor="lightblue">
            1
          </Box>
          <Box padding="$75" backgroundColor="lightgreen">
            2
          </Box>
          <Box padding="$75" backgroundColor="lightcoral">
            3
          </Box>
        </Flex>
        <Text typography="body3">Column:</Text>
        <Flex flexDirection="column" style={{ width: "200px" }}>
          <Box padding="$75" backgroundColor="lightblue">
            1
          </Box>
          <Box padding="$75" backgroundColor="lightgreen">
            2
          </Box>
          <Box padding="$75" backgroundColor="lightcoral">
            3
          </Box>
        </Flex>
      </VStack>

      <Text typography="heading6">Justify Content</Text>
      <VStack gap="$50">
        <Text typography="body3">Center:</Text>
        <Flex justifyContent="center" style={{ border: "1px solid gray", padding: "$50" }}>
          <Box padding="$50" backgroundColor="lightblue">
            Item
          </Box>
          <Box padding="$50" backgroundColor="lightgreen">
            Item
          </Box>
        </Flex>
        <Text typography="body3">Space Between:</Text>
        <Flex justifyContent="space-between" style={{ border: "1px solid gray", padding: "$50" }}>
          <Box padding="$50" backgroundColor="lightblue">
            Item
          </Box>
          <Box padding="$50" backgroundColor="lightgreen">
            Item
          </Box>
        </Flex>
      </VStack>

      <Text typography="heading6">Align Items</Text>
      <VStack gap="$50">
        <Text typography="body3">Center:</Text>
        <Flex
          alignItems="center"
          style={{ border: "1px solid gray", padding: "$50", height: "100px" }}
        >
          <Box padding="$50" backgroundColor="lightblue">
            Short
          </Box>
          <Box padding="$100" backgroundColor="lightgreen">
            Tall Item
          </Box>
        </Flex>
      </VStack>
    </VStack>
  );
};
