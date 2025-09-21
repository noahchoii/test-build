import { Avatar, HStack, Text, VStack } from "@vapor-ui/core";

// import type { ComponentProps } from "react";

// type AA = ComponentProps<"div">;
// type BB = ComponentProps<"img">;

// type CC = Omit<BB, keyof AA>;

export const AvatarTest = () => {
  return (
    <VStack>
      <Text typography="heading6">Default</Text>
      <HStack>
        <Avatar.Root
          alt="hihi"
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
        >
          <Avatar.Image />
          <Avatar.Fallback />
        </Avatar.Root>
      </HStack>
      <Text typography="heading6">{`<Avatar.Simple />`}</Text>
      <HStack>
        <Avatar.Simple
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="sadflkjsadf"
        />
        <Avatar.Simple
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="sm"
          size="sm"
        />
        <Avatar.Simple
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="md"
          size="md"
        />
        <Avatar.Simple
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="lg"
          size="lg"
        />
        <Avatar.Simple
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="xl"
          size="xl"
        />
      </HStack>
      <Text typography="heading6">Fallback</Text>
      <Avatar.Root alt="hihi">
        <Avatar.Image />
        <Avatar.Fallback />
      </Avatar.Root>
      <Text typography="heading6">{`<Avatar.Simple /> (fallback)`}</Text>
      <HStack>
        <Avatar.Simple src="" alt="sm" size="sm" />
        <Avatar.Simple src="" alt="md" size="md" />
        <Avatar.Simple src="" alt="lg" size="lg" />
        <Avatar.Simple src="" alt="xl" size="xl" />
      </HStack>
      <Text typography="heading6">Render Button</Text>
      <HStack>
        <Avatar.Root
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="hihi"
          render={<button />}
        >
          <Avatar.Image />
          <Avatar.Fallback />
        </Avatar.Root>
        <Avatar.Root alt="hihi" render={<button />}>
          <Avatar.Image />
          <Avatar.Fallback />
        </Avatar.Root>
        <Avatar.Simple
          render={<button />}
          src="https://i.namu.wiki/i/w7KZxoPtWzl9qfKZxJfIXzVkoRAqR-c9WZrzWPGkLrshfRsFnZQNrO6aVmOX7UfqgQlqEHuHKdomEG2mg__WZwuyqz9Nd_GQdJKSxkZ1I4HfwpCiSyD9Yi_Gb8N91cE4LjhtqFCz-dNESex5lwMiXQKn9GQNCUOa9RACrXPRRF8.webp"
          alt="rendered button"
        />
        <Avatar.Simple render={<button />} alt="rendered button" />
      </HStack>
    </VStack>
  );
};
