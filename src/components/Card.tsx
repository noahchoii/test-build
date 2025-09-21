import { Card, Text, VStack, HStack, Button, Badge } from "@vapor-ui/core";
import { UserIcon, SettingIcon, HeartOutlineIcon } from "@vapor-ui/icons";

export const CardTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Card</Text>
      <Card.Root style={{ maxWidth: "400px" }}>
        <Card.Header>
          <Text typography="heading5">Basic Card Title</Text>
        </Card.Header>
        <Card.Body>
          <Text typography="body2">
            This is a basic card with header and content. Cards are useful for organizing related
            information.
          </Text>
        </Card.Body>
      </Card.Root>

      <Text typography="heading6">Card with Footer</Text>
      <Card.Root style={{ maxWidth: "400px" }}>
        <Card.Header>
          <Text typography="heading5">Card with Actions</Text>
        </Card.Header>
        <Card.Body>
          <Text typography="body2">
            This card includes a footer with action buttons. Perfect for interactive content.
          </Text>
        </Card.Body>
        <Card.Footer>
          <HStack gap="$100">
            <Button size="sm" variant="outline">
              Cancel
            </Button>
            <Button size="sm">Confirm</Button>
          </HStack>
        </Card.Footer>
      </Card.Root>

      <Text typography="heading6">Card with Icon and Badge</Text>
      <Card.Root style={{ maxWidth: "400px" }}>
        <Card.Header>
          <HStack justifyContent="space-between" alignItems="center">
            <HStack gap="$100" alignItems="center">
              <UserIcon />
              <Text typography="heading5">User Profile</Text>
            </HStack>
            <Badge color="success">Active</Badge>
          </HStack>
        </Card.Header>
        <Card.Body>
          <VStack gap="$100">
            <Text typography="body2">
              Welcome to your profile dashboard. Here you can manage your account settings.
            </Text>
            <HStack gap="$50">
              <Text typography="body3">Status:</Text>
              <Text typography="body3" style={{ color: "#28a745" }}>
                Online
              </Text>
            </HStack>
          </VStack>
        </Card.Body>
        <Card.Footer>
          <HStack gap="$100">
            <Button size="sm" variant="ghost">
              <SettingIcon />
              Settings
            </Button>
            <Button size="sm" variant="outline">
              View Profile
            </Button>
          </HStack>
        </Card.Footer>
      </Card.Root>

      <Text typography="heading6">Multiple Cards</Text>
      <HStack gap="$100" style={{ flexWrap: "wrap" }}>
        <Card.Root style={{ width: "200px" }}>
          <Card.Header>
            <Text typography="heading6">Card 1</Text>
          </Card.Header>
          <Card.Body>
            <Text typography="body3">Small card content</Text>
          </Card.Body>
        </Card.Root>
        <Card.Root style={{ width: "200px" }}>
          <Card.Header>
            <Text typography="heading6">Card 2</Text>
          </Card.Header>
          <Card.Body>
            <Text typography="body3">Another small card</Text>
          </Card.Body>
        </Card.Root>
        <Card.Root style={{ width: "200px" }}>
          <Card.Header>
            <Text typography="heading6">Card 3</Text>
          </Card.Header>
          <Card.Body>
            <Text typography="body3">Third card example</Text>
          </Card.Body>
        </Card.Root>
      </HStack>

      <Text typography="heading6">Card with Complex Content</Text>
      <Card.Root style={{ maxWidth: "500px" }}>
        <Card.Header>
          <HStack justifyContent="space-between" alignItems="center">
            <Text typography="heading4">Product Overview</Text>
            <HStack gap="$50">
              <Badge color="primary">Featured</Badge>
              <Badge color="warning">Limited</Badge>
            </HStack>
          </HStack>
        </Card.Header>
        <Card.Body>
          <VStack gap="$150">
            <Text typography="body1">
              This is a comprehensive product overview showcasing various features and capabilities.
            </Text>
            <HStack gap="$200">
              <VStack gap="$50">
                <Text typography="subtitle2">Features</Text>
                <Text typography="body3">• Advanced functionality</Text>
                <Text typography="body3">• Easy integration</Text>
                <Text typography="body3">• Premium support</Text>
              </VStack>
              <VStack gap="$50">
                <Text typography="subtitle2">Stats</Text>
                <Text typography="body3">Downloads: 1.2M</Text>
                <Text typography="body3">Rating: 4.8/5</Text>
                <Text typography="body3">Reviews: 342</Text>
              </VStack>
            </HStack>
          </VStack>
        </Card.Body>
        <Card.Footer>
          <HStack justifyContent="space-between" alignItems="center">
            <HStack gap="$100">
              <Button size="sm" variant="ghost">
                <HeartOutlineIcon />
                Like
              </Button>
              <Button size="sm" variant="outline">
                Share
              </Button>
            </HStack>
            <Button size="sm">Get Started</Button>
          </HStack>
        </Card.Footer>
      </Card.Root>

      <Text typography="heading6">Custom Styled Cards</Text>
      <HStack gap="$100">
        <Card.Root style={{ maxWidth: "250px", border: "2px solid #007acc" }}>
          <Card.Header style={{ backgroundColor: "#007acc", color: "white" }}>
            <Text typography="heading6" style={{ color: "white" }}>
              Blue Theme
            </Text>
          </Card.Header>
          <Card.Body>
            <Text typography="body3">Custom blue themed card</Text>
          </Card.Body>
        </Card.Root>
        <Card.Root style={{ maxWidth: "250px", border: "2px solid #28a745" }}>
          <Card.Header style={{ backgroundColor: "#28a745", color: "white" }}>
            <Text typography="heading6" style={{ color: "white" }}>
              Green Theme
            </Text>
          </Card.Header>
          <Card.Body>
            <Text typography="body3">Custom green themed card</Text>
          </Card.Body>
        </Card.Root>
      </HStack>
    </VStack>
  );
};
