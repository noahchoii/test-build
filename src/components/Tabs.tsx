import { Tabs, Text, VStack, HStack, Button, TextInput } from "@vapor-ui/core";
import { useState } from "react";

export const TabsTest = () => {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Tabs</Text>
      <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
        <Tabs.List>
          <Tabs.Trigger value="tab1">
            <Text>Home</Text>
          </Tabs.Trigger>
          <Tabs.Trigger value="tab2">
            <Text>About</Text>
          </Tabs.Trigger>
          <Tabs.Trigger value="tab3">
            <Text>Contact</Text>
          </Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>

        <Tabs.Panel value="tab1">
          <VStack gap="$75" style={{ padding: "$150" }}>
            <Text typography="heading5">Welcome Home</Text>
            <Text typography="body2">
              This is the home tab content. Here you can find an overview of all the main features
              and recent updates.
            </Text>
            <Button>Get Started</Button>
          </VStack>
        </Tabs.Panel>

        <Tabs.Panel value="tab2">
          <VStack gap="$75" style={{ padding: "$150" }}>
            <Text typography="heading5">About Us</Text>
            <Text typography="body2">
              Learn more about our company, mission, and the team behind this amazing product.
            </Text>
            <Text typography="body3">
              We've been building great software since 2020, focusing on user experience and
              innovation.
            </Text>
          </VStack>
        </Tabs.Panel>

        <Tabs.Panel value="tab3">
          <VStack gap="$75" style={{ padding: "$150" }}>
            <Text typography="heading5">Contact Us</Text>
            <Text typography="body2">Get in touch with our team. We'd love to hear from you!</Text>
            <VStack gap="$50">
              <TextInput placeholder="Your name" />
              <TextInput type="email" placeholder="Your email" />
              <Button>Send Message</Button>
            </VStack>
          </VStack>
        </Tabs.Panel>
      </Tabs.Root>

      <Text typography="heading6">Vertical Tabs</Text>
      <Tabs.Root orientation="vertical" defaultValue="profile">
        <HStack gap="$100">
          <Tabs.List>
            <Tabs.Trigger value="profile">
              <Text>Profile</Text>
            </Tabs.Trigger>
            <Tabs.Trigger value="settings">
              <Text>Settings</Text>
            </Tabs.Trigger>
            <Tabs.Trigger value="billing">
              <Text>Billing</Text>
            </Tabs.Trigger>
            <Tabs.Trigger value="security">
              <Text>Security</Text>
            </Tabs.Trigger>
          </Tabs.List>

          <VStack gap="$75" style={{ flex: 1 }}>
            <Tabs.Panel value="profile">
              <VStack gap="$75" style={{ padding: "$150" }}>
                <Text typography="heading5">Profile Settings</Text>
                <VStack gap="$50">
                  <VStack gap="$25">
                    <Text typography="body3">Full Name</Text>
                    <TextInput defaultValue="John Doe" />
                  </VStack>
                  <VStack gap="$25">
                    <Text typography="body3">Email</Text>
                    <TextInput type="email" defaultValue="john@example.com" />
                  </VStack>
                  <Button>Save Changes</Button>
                </VStack>
              </VStack>
            </Tabs.Panel>

            <Tabs.Panel value="settings">
              <VStack gap="$75" style={{ padding: "$150" }}>
                <Text typography="heading5">App Settings</Text>
                <Text typography="body2">Configure your application preferences and behavior.</Text>
              </VStack>
            </Tabs.Panel>

            <Tabs.Panel value="billing">
              <VStack gap="$75" style={{ padding: "$150" }}>
                <Text typography="heading5">Billing Information</Text>
                <Text typography="body2">Manage your subscription and payment methods.</Text>
              </VStack>
            </Tabs.Panel>

            <Tabs.Panel value="security">
              <VStack gap="$75" style={{ padding: "$150" }}>
                <Text typography="heading5">Security Settings</Text>
                <Text typography="body2">
                  Update your password and two-factor authentication settings.
                </Text>
              </VStack>
            </Tabs.Panel>
          </VStack>
        </HStack>
      </Tabs.Root>

      <Text typography="heading6">Tabs with Icons and Badges</Text>
      <Tabs.Root defaultValue="inbox">
        <Tabs.List>
          <Tabs.Trigger value="inbox">
            <HStack gap="$50" alignItems="center">
              <Text>Inbox</Text>
              <Text
                typography="body3"
                style={{
                  backgroundColor: "red",
                  color: "white",
                  padding: "2px 6px",
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
              >
                5
              </Text>
            </HStack>
          </Tabs.Trigger>
          <Tabs.Trigger value="sent">
            <Text>Sent</Text>
          </Tabs.Trigger>
          <Tabs.Trigger value="drafts">
            <HStack gap="$50" alignItems="center">
              <Text>Drafts</Text>
              <Text
                typography="body3"
                style={{
                  backgroundColor: "gray",
                  color: "white",
                  padding: "2px 6px",
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
              >
                2
              </Text>
            </HStack>
          </Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>

        <Tabs.Panel value="inbox">
          <VStack gap="$50" style={{ padding: "$150" }}>
            <Text typography="heading5">Inbox (5 new messages)</Text>
            <Text typography="body2">Your latest messages and notifications.</Text>
          </VStack>
        </Tabs.Panel>

        <Tabs.Panel value="sent">
          <VStack gap="$50" style={{ padding: "$150" }}>
            <Text typography="heading5">Sent Messages</Text>
            <Text typography="body2">Messages you've sent to others.</Text>
          </VStack>
        </Tabs.Panel>

        <Tabs.Panel value="drafts">
          <VStack gap="$50" style={{ padding: "$150" }}>
            <Text typography="heading5">Draft Messages (2)</Text>
            <Text typography="body2">Messages you haven't sent yet.</Text>
          </VStack>
        </Tabs.Panel>
      </Tabs.Root>

      <Text typography="heading6">Disabled Tab</Text>
      <Tabs.Root defaultValue="enabled1">
        <Tabs.List>
          <Tabs.Trigger value="enabled1">
            <Text>Enabled 1</Text>
          </Tabs.Trigger>
          <Tabs.Trigger value="disabled" disabled>
            <Text>Disabled</Text>
          </Tabs.Trigger>
          <Tabs.Trigger value="enabled2">
            <Text>Enabled 2</Text>
          </Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>

        <Tabs.Panel value="enabled1">
          <div style={{ padding: "$150" }}>
            <Text typography="body2">This tab is enabled and working normally.</Text>
          </div>
        </Tabs.Panel>

        <Tabs.Panel value="enabled2">
          <div style={{ padding: "$150" }}>
            <Text typography="body2">This is another enabled tab.</Text>
          </div>
        </Tabs.Panel>
      </Tabs.Root>
    </VStack>
  );
};
