import { Button, Text, VStack } from "@vapor-ui/core";
import { useState, type MouseEvent } from "react";

export const ButtonTest = () => {
  const [loading, setLoading] = useState(false);
  const startLoading = (_event: MouseEvent<HTMLButtonElement>, timer?: number) => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, timer || 1000);
  };

  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <Button>Button 1</Button>
      <Text typography="heading6">Size</Text>
      <VStack>
        <Button size="sm">sm Button</Button>
        <Button size="md">md Button</Button>
        <Button size="lg">lg Button</Button>
        <Button size="xl">xl Button</Button>
      </VStack>
      <Text typography="heading6">Color</Text>
      <VStack>
        <Button color="primary">primary Button</Button>
        <Button color="secondary">secondary Button</Button>
        <Button color="success">success Button</Button>
        <Button color="warning">warning Button</Button>
        <Button color="danger">danger Button</Button>
        <Button color="contrast">contrast Button</Button>
      </VStack>
      <Text typography="heading6">Render(Anchor Button)</Text>
      <Button render={<a href="https://google.com" />}>Move to Google</Button>
      <Text typography="heading6">Loading Button</Text>
      <Button onClick={startLoading}>{loading ? "Loading..." : "Loading Button"}</Button>
    </VStack>
  );
};
