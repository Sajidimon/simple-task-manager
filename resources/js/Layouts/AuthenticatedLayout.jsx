import { 
    Box, 
    Flex, 
    HStack, 
    Link as ChakraLink, 
    IconButton, 
    Button, 
    Menu, 
    MenuButton, 
    MenuList, 
    MenuItem, 
    useDisclosure, 
    useColorModeValue, 
    Stack,
    Text,
    Container,
    Avatar
} from '@chakra-ui/react';
import { FiMenu, FiX, FiChevronDown, FiBell, FiSettings, FiLogOut, FiUser } from 'react-icons/fi';
import { Link, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const { isOpen, onOpen, onClose } = useDisclosure();

    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    return (
        <Box minH="100vh" bg={useColorModeValue('gray.50', 'gray.900')}>
            <Box 
                bg={bg} 
                px={4} 
                borderBottom={1} 
                borderStyle={'solid'} 
                borderColor={borderColor}
                position="sticky"
                top="0"
                zIndex="sticky"
            >
                <Container maxW="container.xl">
                    <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
                        <IconButton
                            size={'md'}
                            icon={isOpen ? <FiX /> : <FiMenu />}
                            aria-label={'Open Menu'}
                            display={{ md: 'none' }}
                            onClick={isOpen ? onClose : onOpen}
                        />
                        <HStack spacing={8} alignItems={'center'}>
                            <Box fontWeight="bold" fontSize="xl" color="indigo.500">
                                <Link href="/">TaskFlow</Link>
                            </Box>
                            <HStack
                                as={'nav'}
                                spacing={4}
                                display={{ base: 'none', md: 'flex' }}>
                                <ChakraLink
                                    as={Link}
                                    px={2}
                                    py={1}
                                    rounded={'md'}
                                    _hover={{
                                        textDecoration: 'none',
                                        bg: useColorModeValue('gray.200', 'gray.700'),
                                    }}
                                    href={route('dashboard')}>
                                    Dashboard
                                </ChakraLink>
                            </HStack>
                        </HStack>
                        <Flex alignItems={'center'}>
                            <IconButton
                                size="lg"
                                variant="ghost"
                                aria-label="open menu"
                                icon={<FiBell />}
                                mr={2}
                            />
                            <Menu>
                                <MenuButton
                                    as={Button}
                                    rounded={'full'}
                                    variant={'link'}
                                    cursor={'pointer'}
                                    minW={0}>
                                    <Avatar
                                        size={'sm'}
                                        name={user.name}
                                        bg="indigo.500"
                                    />
                                </MenuButton>
                                <MenuList>
                                    <MenuItem as={Link} href={route('profile.edit')} icon={<FiUser />}>Profile</MenuItem>
                                    <MenuItem 
                                        as={Link} 
                                        href={route('logout')} 
                                        method="post" 
                                        icon={<FiLogOut />}
                                        color="red.500"
                                    >
                                        Logout
                                    </MenuItem>
                                </MenuList>
                            </Menu>
                        </Flex>
                    </Flex>
                </Container>

                {isOpen ? (
                    <Box pb={4} display={{ md: 'none' }}>
                        <Stack as={'nav'} spacing={4}>
                            <ChakraLink as={Link} href={route('dashboard')}>Dashboard</ChakraLink>
                        </Stack>
                    </Box>
                ) : null}
            </Box>

            {header && (
                <Box bg={bg} shadow="sm">
                    <Container maxW="container.xl" py={6}>
                        {header}
                    </Container>
                </Box>
            )}

            <Box as="main">
                {children}
            </Box>
        </Box>
    );
}
