import { Flex, Text, Button, Card, Heading, Container } from "@radix-ui/themes";

export default function Home() {
  return (
    <Container size="2" p="6" style={{ marginTop: '10vh' }}>
      <Card size="3">
        <Flex direction="column" gap="4">
          <Heading size="6">¡Tema Oscuro y Radix UI configurados!</Heading>
          <Text as="p" color="gray" size="2">
            La paleta Zinc oscura (Shadcn) combinada con el acento Violeta de Radix Themes
            y la fuente Plus Jakarta Sans ya están funcionando.
          </Text>
          <Flex gap="3" mt="2">
            <Button size="3" variant="solid">
              Botón Primario Violeta
            </Button>
            <Button size="3" variant="soft" color="gray">
              Botón Secundario
            </Button>
          </Flex>
        </Flex>
      </Card>
    </Container>
  );
}
