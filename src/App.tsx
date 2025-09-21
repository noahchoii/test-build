import { VStack, Text } from "@vapor-ui/core";
import { AvatarTest } from "./components/Avatar";
import { BadgeTest } from "./components/Badge";
import { BoxTest } from "./components/Box";
import { BreadcrumbTest } from "./components/Breadcrumb";
import { ButtonTest } from "./components/Button";
import { CalloutTest } from "./components/Callout";
import { HStackTest } from "./components/HStack";
import { IconButtonTest } from "./components/IconButton";
import { MenuTest } from "./components/Menu";
import { CardTest } from "./components/Card";
import { CheckboxTest } from "./components/Checkbox";
import { CollapsibleTest } from "./components/Collapsible";
// import { FieldTest } from "./components/Field";
import { FlexTest } from "./components/Flex";
import { GridTest } from "./components/Grid";
import { TextInputTest } from "./components/TextInput";
import { TextareaTest } from "./components/Textarea";
import { SelectTest } from "./components/Select";
import { MultiSelectTest } from "./components/MultiSelect";
import { TooltipTest } from "./components/Tooltip";
import { SwitchTest } from "./components/Switch";
import { RadioTest } from "./components/Radio";
import { RadioGroupTest } from "./components/RadioGroup";
import { TabsTest } from "./components/Tabs";

const Title = () => (
  <Text
    typography="heading1"
    style={{
      textAlign: "center",
      padding: "$300",
      backgroundColor: "lemonchiffon",
      marginBottom: "$200",
    }}
  >
    @vapor-ui/core Component Examples
  </Text>
);

function App() {
  return (
    <VStack gap="$200">
      <Title />

      <AvatarTest />
      <BadgeTest />
      <BoxTest />
      <BreadcrumbTest />
      <ButtonTest />
      <CalloutTest />
      <CardTest />
      <CheckboxTest />
      <CollapsibleTest />
      {/* <FieldTest /> */}
      <FlexTest />
      <GridTest />
      <HStackTest />
      <IconButtonTest />
      <MenuTest />
      <TextInputTest />
      <TextareaTest />
      <TabsTest />
      <RadioTest />
      <RadioGroupTest />
      <SwitchTest />
      <TooltipTest />
      <SelectTest />
      <MultiSelectTest />
    </VStack>
  );
}

export default App;
