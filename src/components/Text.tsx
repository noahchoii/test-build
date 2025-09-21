import { Text, VStack, Box } from "@vapor-ui/core";

export const TextTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Typography</Text>
      <VStack gap="$50">
        <Text typography="display1">Display 1 - Large Display Text</Text>
        <Text typography="display2">Display 2 - Medium Display Text</Text>
        <Text typography="display3">Display 3 - Small Display Text</Text>
        <Text typography="display4">Display 4 - Extra Small Display Text</Text>
        <Text typography="heading1">Heading 1 - Main Title</Text>
        <Text typography="heading2">Heading 2 - Section Title</Text>
        <Text typography="heading3">Heading 3 - Subsection Title</Text>
        <Text typography="heading4">Heading 4 - Minor Heading</Text>
        <Text typography="heading5">Heading 5 - Small Heading</Text>
        <Text typography="heading6">Heading 6 - Smallest Heading</Text>
        <Text typography="subtitle1">Subtitle 1 - Large Subtitle</Text>
        <Text typography="subtitle2">Subtitle 2 - Small Subtitle</Text>
        <Text typography="body1">Body 1 - Regular body text for main content</Text>
        <Text typography="body2">Body 2 - Secondary body text for descriptions</Text>
        <Text typography="body3">Body 3 - Small body text for captions</Text>
      </VStack>

      <Text typography="heading6">Render Elements</Text>
      <VStack gap="$50">
        <Text render={<h1 />} typography="body1">
          This text is rendered as h1 element but with body1 typography
        </Text>
        <Text render={<span />} typography="heading3">
          This text is rendered as span element but with heading3 typography
        </Text>
        <Text render={<strong />} typography="body2">
          This text is rendered as strong element for semantic emphasis
        </Text>
        <Text render={<em />} typography="body2">
          This text is rendered as em element for semantic emphasis
        </Text>
        <Text render={<p />} typography="body1">
          This text is rendered as p element with paragraph semantics
        </Text>
        <Text render={<code />} typography="body3">
          This text is rendered as code element for inline code
        </Text>
      </VStack>

      <Text typography="heading6">Custom Styling</Text>
      <VStack gap="$50">
        <Text style={{ textDecoration: "underline" }}>Underlined text with custom style</Text>
        <Text style={{ textTransform: "uppercase" }}>uppercase text with custom style</Text>
        <Text style={{ letterSpacing: "2px" }}>Spaced out text with custom letter spacing</Text>
        <Text style={{ fontStyle: "italic" }}>Italic text with custom style</Text>
        <Text style={{ fontWeight: "bold" }}>Bold text with custom style</Text>
        <Text style={{ color: "#007acc" }}>Custom color text</Text>
      </VStack>

      <Text typography="heading6">Text on Different Backgrounds</Text>
      <VStack gap="$50">
        <Box backgroundColor="lightblue" padding="$100">
          <Text typography="body1">Text on light blue background</Text>
        </Box>
        <Box backgroundColor="lightgreen" padding="$100">
          <Text typography="body1">Text on light green background</Text>
        </Box>
        <Box backgroundColor="lightcoral" padding="$100">
          <Text typography="body1">Text on light coral background</Text>
        </Box>
        <Box backgroundColor="$black" padding="$100">
          <Text typography="body1" style={{ color: "white" }}>
            White text on black background
          </Text>
        </Box>
      </VStack>

      <Text typography="heading6">Long Text Example</Text>
      <VStack gap="$50" style={{ maxWidth: "600px" }}>
        <Text typography="body1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </Text>
        <Text typography="body2">
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
          anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium.
        </Text>
      </VStack>
    </VStack>
  );
};
