import { Textarea, Text, VStack, HStack } from "@vapor-ui/core";
import { useState } from "react";

export const TextareaTest = () => {
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("This is great!");

  const charCount = message.length;
  const maxChars = 200;

  return (
    <VStack gap="$100">
      <Text typography="heading6">Basic Textarea</Text>
      <Textarea placeholder="Enter your message here..." />

      <Text typography="heading6">Controlled Textarea</Text>
      <VStack gap="$50">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <Text typography="body3">Characters: {charCount}</Text>
      </VStack>

      <Text typography="heading6">Textarea with Character Limit</Text>
      <VStack gap="$50">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Max 200 characters..."
          maxLength={maxChars}
        />
        <HStack justifyContent="space-between">
          <Text
            typography="body3"
            style={{ color: charCount > maxChars * 0.8 ? "orange" : "gray" }}
          >
            {charCount}/{maxChars} characters
          </Text>
          <Text typography="body3" style={{ color: charCount >= maxChars ? "red" : "gray" }}>
            {maxChars - charCount} remaining
          </Text>
        </HStack>
      </VStack>

      <Text typography="heading6">Textarea Sizes</Text>
      <VStack gap="$50">
        <VStack gap="$25">
          <Text typography="body3">Small:</Text>
          <Textarea size="sm" placeholder="Small textarea" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">Medium (default):</Text>
          <Textarea size="md" placeholder="Medium textarea" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">Large:</Text>
          <Textarea size="lg" placeholder="Large textarea" />
        </VStack>
      </VStack>

      <Text typography="heading6">Textarea Rows</Text>
      <VStack gap="$50">
        <VStack gap="$25">
          <Text typography="body3">2 rows:</Text>
          <Textarea rows={2} placeholder="Short textarea (2 rows)" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">5 rows:</Text>
          <Textarea rows={5} placeholder="Tall textarea (5 rows)" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">8 rows:</Text>
          <Textarea rows={8} placeholder="Very tall textarea (8 rows)" />
        </VStack>
      </VStack>

      <Text typography="heading6">Textarea States</Text>
      <VStack gap="$50">
        <VStack gap="$25">
          <Text typography="body3">Normal:</Text>
          <Textarea placeholder="Normal state" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">Disabled:</Text>
          <Textarea disabled placeholder="Disabled textarea" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">Invalid:</Text>
          <Textarea invalid placeholder="Invalid textarea" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">Required:</Text>
          <Textarea required placeholder="Required textarea" />
        </VStack>

        <VStack gap="$25">
          <Text typography="body3">Read-only:</Text>
          <Textarea readOnly value="This textarea is read-only and cannot be edited." />
        </VStack>
      </VStack>

      <Text typography="heading6">Textarea with Default Value</Text>
      <Textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} rows={4} />

      <Text typography="heading6">Resizable Textarea</Text>
      <VStack gap="$25">
        <Text typography="body3">This textarea can be resized:</Text>
        <Textarea
          placeholder="You can resize this textarea by dragging the corner..."
          rows={4}
          autoResize
          style={{ resize: "both" }}
        />
      </VStack>

      <Text typography="heading6">Form Example</Text>
      <VStack
        gap="$75"
        style={{ padding: "$150", border: "1px solid #e0e0e0", borderRadius: "8px" }}
      >
        <Text typography="heading6">Send Feedback</Text>

        <VStack gap="$50">
          <VStack gap="$25">
            <Text typography="body3">Subject:</Text>
            <Textarea placeholder="Brief subject line..." rows={1} style={{ resize: "none" }} />
          </VStack>

          <VStack gap="$25">
            <Text typography="body3">Message:</Text>
            <Textarea placeholder="Tell us what you think..." rows={6} />
          </VStack>

          <HStack justifyContent="flex-end">
            <button
              style={{
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Send Feedback
            </button>
          </HStack>
        </VStack>
      </VStack>
    </VStack>
  );
};
