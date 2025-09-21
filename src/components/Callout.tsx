import { Callout, Text, VStack } from "@vapor-ui/core";
import { HeartOutlineIcon } from "@vapor-ui/icons";

export const CalloutTest = () => {
  return (
    <VStack gap="$100">
      <Text typography="heading6">Default</Text>
      <Callout.Root>sadfsadf</Callout.Root>

      <Text typography="heading6">Color</Text>
      <Callout.Root color="primary">primary</Callout.Root>
      <Callout.Root color="contrast">contrast</Callout.Root>
      <Callout.Root color="danger">danger</Callout.Root>
      <Callout.Root color="hint">hint</Callout.Root>
      <Callout.Root color="success">success</Callout.Root>
      <Callout.Root color="warning">warning</Callout.Root>

      <Text typography="heading6">With Icon</Text>
      <Callout.Root>
        <Callout.Icon>
          <HeartOutlineIcon />
        </Callout.Icon>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quod fugiat minima quam eius
        minus tempora labore quaerat nihil, magni eos. Quam tempora fugiat quod corporis deserunt,
        omnis assumenda non!
      </Callout.Root>
      <Callout.Root>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quod fugiat minima quam eius
        minus tempora labore quaerat nihil, magni eos. Quam tempora fugiat quod corporis deserunt,
        omnis assumenda non!
        <Callout.Icon>
          <HeartOutlineIcon />
        </Callout.Icon>
      </Callout.Root>
      <Callout.Root>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit quod fugiat minima quam eius
        minus tempora labore quaerat nihil, magni eos. Quam tempora fugiat quod corporis deserunt,
        omnis assumenda non!
        <Callout.Icon>
          <HeartOutlineIcon />
        </Callout.Icon>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe a expedita tempora nulla
        aspernatur enim esse perferendis delectus, maxime accusantium consequuntur excepturi quos
        molestiae harum mollitia ducimus. Veniam, fuga consequatur.
      </Callout.Root>
    </VStack>
  );
};
