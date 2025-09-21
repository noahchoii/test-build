import { Grid, Text, VStack, Box } from "@vapor-ui/core";

export const GridTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <Grid.Root templateColumns="repeat(3, 1fr)" gap="$100">
        <Box padding="$100" backgroundColor="lightblue">
          Item 1
        </Box>
        <Box padding="$100" backgroundColor="lightgreen">
          Item 2
        </Box>
        <Box padding="$100" backgroundColor="lightcoral">
          Item 3
        </Box>
        <Box padding="$100" backgroundColor="lightyellow">
          Item 4
        </Box>
        <Box padding="$100" backgroundColor="lightpink">
          Item 5
        </Box>
        <Box padding="$100" backgroundColor="lightgray">
          Item 6
        </Box>
      </Grid.Root>

      <Text typography="heading6">Basic Grid</Text>
      <Grid.Root templateColumns="repeat(3, 1fr)" gap="$100">
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightblue">
            Item 1
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 2
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 3
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightyellow">
            Item 4
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightpink">
            Item 5
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightgray">
            Item 6
          </Box>
        </Grid.Item>
      </Grid.Root>

      <Text typography="heading6">Responsive Grid</Text>
      <Grid.Root templateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap="$100">
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightblue">
            Responsive 1
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightgreen">
            Responsive 2
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightcoral">
            Responsive 3
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightyellow">
            Responsive 4
          </Box>
        </Grid.Item>
      </Grid.Root>

      <Text typography="heading6">Grid with Column Spans</Text>
      <Grid.Root templateColumns="repeat(4, 1fr)" gap="$100">
        <Grid.Item colSpan="2">
          <Box padding="$100" backgroundColor="lightblue">
            Wide Item (2 columns)
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightgreen">
            Item 1
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$100" backgroundColor="lightcoral">
            Item 2
          </Box>
        </Grid.Item>
      </Grid.Root>

      <Text typography="heading6">Grid Flow</Text>
      <Grid.Root templateColumns="repeat(3, 1fr)" flow="row" gap="$100">
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightblue">
            1
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightgreen">
            2
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightcoral">
            3
          </Box>
        </Grid.Item>
        <Grid.Item>
          <Box padding="$75" backgroundColor="lightyellow">
            4
          </Box>
        </Grid.Item>
      </Grid.Root>
    </VStack>
  );
};
