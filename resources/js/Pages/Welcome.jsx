import { Head, Link as InertiaLink } from '@inertiajs/react';
import { 
    Box, 
    Button, 
    Container, 
    Flex, 
    Heading, 
    Text, 
    Stack, 
    Icon, 
    useColorModeValue, 
    Image, 
    SimpleGrid,
    Link as ChakraLink
} from '@chakra-ui/react';
import { FiCheckCircle, FiLayout, FiShield, FiTrendingUp } from 'react-icons/fi';

export default function Welcome({ auth }) {
    const bg = useColorModeValue('gray.50', 'gray.900');
    const color = useColorModeValue('gray.800', 'white');

    return (
        <Box bg={bg} color={color} minH="100vh">
            <Head title="Premium Task Manager" />
            
            {/* Navigation */}
            <Flex
                as="nav"
                align="center"
                justify="space-between"
                wrap="wrap"
                padding="1.5rem"
                bg={useColorModeValue('white', 'gray.800')}
                boxShadow="sm"
                position="sticky"
                top="0"
                zIndex="10"
            >
                <Flex align="center" mr={5}>
                    <Heading as="h1" size="lg" letterSpacing={'tighter'} color="indigo.500">
                        TaskFlow
                    </Heading>
                </Flex>

                <Stack direction="row" spacing={4} align="center">
                    {auth.user ? (
                        <Button
                            as={InertiaLink}
                            href={route('dashboard')}
                            colorScheme="indigo"
                            variant="solid"
                        >
                            Dashboard
                        </Button>
                    ) : (
                        <>
                            <ChakraLink as={InertiaLink} href={route('login')} fontWeight="semibold">
                                Sign In
                            </ChakraLink>
                            <Button
                                as={InertiaLink}
                                href={route('register')}
                                colorScheme="indigo"
                                variant="solid"
                            >
                                Get Started
                            </Button>
                        </>
                    )}
                </Stack>
            </Flex>

            {/* Hero Section */}
            <Container maxW={'5xl'} py={24}>
                <Stack
                    textAlign={'center'}
                    align={'center'}
                    spacing={{ base: 8, md: 10 }}
                >
                    <Heading
                        fontWeight={600}
                        fontSize={{ base: '3xl', md: '5xl', lg: '6xl' }}
                        lineHeight={'110%'}
                    >
                        Managing tasks{' '}
                        <Text as={'span'} color={'indigo.400'}>
                            made simple.
                        </Text>
                    </Heading>
                    <Text color={'gray.500'} maxW={'3xl'} fontSize={'xl'}>
                        Organize your team, track progress, and hit your deadlines with the world's most intuitive 
                        task management system built for high-performance teams.
                    </Text>
                    <Stack spacing={6} direction={'row'}>
                        <Button
                            as={InertiaLink}
                            href={route('register')}
                            rounded={'full'}
                            px={6}
                            colorScheme={'indigo'}
                            bg={'indigo.400'}
                            _hover={{ bg: 'indigo.500' }}>
                            Start for Free
                        </Button>
                        <Button 
                            rounded={'full'} 
                            px={6}
                            variant="outline"
                            colorScheme="indigo"
                        >
                            Learn More
                        </Button>
                    </Stack>
                </Stack>
            </Container>

            {/* Features Section */}
            <Box bg={useColorModeValue('white', 'gray.800')} py={20}>
                <Container maxW={'6xl'}>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
                        <Feature
                            icon={<Icon as={FiLayout} w={10} h={10} />}
                            title={'Kanban Board'}
                            text={'Visualize your workflow with our premium Kanban boards. Drag and drop tasks with ease.'}
                        />
                        <Feature
                            icon={<Icon as={FiShield} w={10} h={10} />}
                            title={'Secure & Reliable'}
                            text={'Enterprise-grade security and 99.9% uptime to keep your data safe and always available.'}
                        />
                        <Feature
                            icon={<Icon as={FiTrendingUp} w={10} h={10} />}
                            title={'Insights & Stats'}
                            text={'Track your team performance with built-in analytics and progress reports.'}
                        />
                    </SimpleGrid>
                </Container>
            </Box>

            {/* Footer */}
            <Box
                borderTopWidth={1}
                borderStyle={'solid'}
                borderColor={useColorModeValue('gray.200', 'gray.700')}
                py={10}
            >
                <Container maxW={'6xl'} textAlign="center">
                    <Text>© 2026 TaskFlow Inc. All rights reserved</Text>
                </Container>
            </Box>
        </Box>
    );
}

const Feature = ({ title, text, icon }) => {
    return (
        <Stack align={'center'} textAlign="center">
            <Flex
                w={16}
                h={16}
                align={'center'}
                justify={'center'}
                color={'white'}
                rounded={'full'}
                bg={'indigo.400'}
                mb={1}>
                {icon}
            </Flex>
            <Text fontWeight={600} fontSize="xl">{title}</Text>
            <Text color={'gray.500'}>{text}</Text>
        </Stack>
    );
};
