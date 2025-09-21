import { NavigationMenu, Text, VStack, HStack } from "@vapor-ui/core";
import {
  ChevronDownOutlineIcon,
  HomeIcon,
  DocumentViewerOutlineIcon,
  UserIcon,
} from "@vapor-ui/icons";

export const NavigationMenuTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Navigation Menu</Text>
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>
              <HStack gap="$50" alignItems="center">
                <HomeIcon />
                <Text>Home</Text>
              </HStack>
            </NavigationMenu.Trigger>
          </NavigationMenu.Item>

          <NavigationMenu.Item>
            <NavigationMenu.Trigger>
              <HStack gap="$50" alignItems="center">
                <DocumentViewerOutlineIcon />
                <Text>Products</Text>
                <ChevronDownOutlineIcon />
              </HStack>
            </NavigationMenu.Trigger>
            <NavigationMenu.Panel>
              <VStack gap="$50" padding="$100">
                <NavigationMenu.Link href="#web-dev">
                  <Text>Web Development</Text>
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#mobile-dev">
                  <Text>Mobile Development</Text>
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#design">
                  <Text>Design Tools</Text>
                </NavigationMenu.Link>
              </VStack>
            </NavigationMenu.Panel>
          </NavigationMenu.Item>

          <NavigationMenu.Item>
            <NavigationMenu.Trigger>
              <HStack gap="$50" alignItems="center">
                <UserIcon />
                <Text>About</Text>
              </HStack>
            </NavigationMenu.Trigger>
          </NavigationMenu.Item>
        </NavigationMenu.List>

        <NavigationMenu.Content />
      </NavigationMenu.Root>

      <Text typography="heading6">Navigation Menu with Complex Content</Text>
      <NavigationMenu.Root aria-label="Services">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>
              <HStack gap="$50" alignItems="center">
                <Text>Services</Text>
                <ChevronDownOutlineIcon />
              </HStack>
            </NavigationMenu.Trigger>
            <NavigationMenu.Panel>
              <div style={{ padding: "$150", minWidth: "400px" }}>
                <VStack gap="$100">
                  <VStack gap="$50">
                    <Text typography="heading6">Development</Text>
                    <VStack gap="$25">
                      <NavigationMenu.Link href="#frontend">
                        <Text typography="body3">Frontend Development</Text>
                      </NavigationMenu.Link>
                      <NavigationMenu.Link href="#backend">
                        <Text typography="body3">Backend Development</Text>
                      </NavigationMenu.Link>
                      <NavigationMenu.Link href="#fullstack">
                        <Text typography="body3">Full Stack Solutions</Text>
                      </NavigationMenu.Link>
                    </VStack>
                  </VStack>

                  <VStack gap="$50">
                    <Text typography="heading6">Consulting</Text>
                    <VStack gap="$25">
                      <NavigationMenu.Link href="#strategy">
                        <Text typography="body3">Tech Strategy</Text>
                      </NavigationMenu.Link>
                      <NavigationMenu.Link href="#audit">
                        <Text typography="body3">Code Audit</Text>
                      </NavigationMenu.Link>
                    </VStack>
                  </VStack>
                </VStack>
              </div>
            </NavigationMenu.Panel>
          </NavigationMenu.Item>

          <NavigationMenu.Item>
            <NavigationMenu.Link href="#contact">
              <Text>Contact</Text>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Content />
      </NavigationMenu.Root>

      <Text typography="heading6">Vertical Navigation Menu</Text>
      <NavigationMenu.Root orientation="vertical" aria-label="Vertical Menu">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#dashboard">
              <HStack gap="$50" alignItems="center">
                <HomeIcon />
                <Text>Dashboard</Text>
              </HStack>
            </NavigationMenu.Link>
          </NavigationMenu.Item>

          <NavigationMenu.Item>
            <NavigationMenu.Trigger>
              <HStack gap="$50" alignItems="center">
                <DocumentViewerOutlineIcon />
                <Text>Reports</Text>
                <ChevronDownOutlineIcon />
              </HStack>
            </NavigationMenu.Trigger>
            <NavigationMenu.Panel>
              <VStack gap="$50" padding="$100">
                <NavigationMenu.Link href="#sales">
                  <Text>Sales Report</Text>
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#analytics">
                  <Text>Analytics</Text>
                </NavigationMenu.Link>
              </VStack>
            </NavigationMenu.Panel>
          </NavigationMenu.Item>

          <NavigationMenu.Item>
            <NavigationMenu.Link href="#settings">
              <HStack gap="$50" alignItems="center">
                <UserIcon />
                <Text>Settings</Text>
              </HStack>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>

        <NavigationMenu.Content />
      </NavigationMenu.Root>
    </VStack>
  );
};
