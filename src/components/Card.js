import { Box, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <Box
      borderRadius="lg"
      overflow="hidden"
      backgroundColor="white"
      boxShadow="md"
      _hover={{ boxShadow: "xl", transform: "translateY(-4px)" }}
      transition="all 0.2s ease"
      cursor="pointer"
    >
      {/* Project image */}
      <Image src={imageSrc} alt={title} objectFit="cover" width="100%" />

      {/* Text content */}
      <VStack align="start" spacing={3} p={4}>
        <Heading as="h3" size="md" color="black">
          {title}
        </Heading>

        <Text fontSize="sm" color="gray.600">
          {description}
        </Text>

        {/* CTA row */}
        <HStack spacing={2} color="blue.600">
          <Text fontWeight="bold">Learn more</Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x" />
        </HStack>
      </VStack>
    </Box>
  );
};

export default Card;
