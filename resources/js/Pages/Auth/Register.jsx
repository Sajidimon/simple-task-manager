import { useEffect } from 'react';
import { 
    Box, 
    Button, 
    Container, 
    FormControl, 
    FormLabel, 
    Heading, 
    Input, 
    Stack, 
    Text, 
    Link as ChakraLink,
    useColorModeValue,
    FormErrorMessage
} from '@chakra-ui/react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <Box 
            minH="100vh" 
            display="flex" 
            alignItems="center" 
            justifyContent="center"
            bg={useColorModeValue('gray.50', 'gray.900')}
        >
            <Head title="Register" />
            
            <Container maxW="md">
                <Box 
                    p={8} 
                    bg={useColorModeValue('white', 'gray.800')} 
                    boxShadow="xl" 
                    rounded="xl"
                    borderWidth={1}
                >
                    <Stack spacing={4} mb={8} textAlign="center">
                        <Heading size="xl" color="indigo.500">Create Account</Heading>
                        <Text color="gray.500">Join TaskFlow and start managing your tasks efficiently.</Text>
                    </Stack>

                    <form onSubmit={submit}>
                        <Stack spacing={4}>
                            <FormControl isInvalid={errors.name}>
                                <FormLabel>Name</FormLabel>
                                <Input 
                                    name="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Full Name"
                                    autoFocus
                                />
                                <FormErrorMessage>{errors.name}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={errors.email}>
                                <FormLabel>Email</FormLabel>
                                <Input 
                                    type="email" 
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="your-email@example.com"
                                />
                                <FormErrorMessage>{errors.email}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={errors.password}>
                                <FormLabel>Password</FormLabel>
                                <Input 
                                    type="password" 
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="******"
                                />
                                <FormErrorMessage>{errors.password}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={errors.password_confirmation}>
                                <FormLabel>Confirm Password</FormLabel>
                                <Input 
                                    type="password" 
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    placeholder="******"
                                />
                                <FormErrorMessage>{errors.password_confirmation}</FormErrorMessage>
                            </FormControl>

                            <Button 
                                type="submit" 
                                colorScheme="indigo" 
                                size="lg" 
                                fontSize="md"
                                isLoading={processing}
                            >
                                Register
                            </Button>
                        </Stack>
                    </form>

                    <Text mt={6} textAlign="center" color="gray.500">
                        Already have an account?{' '}
                        <ChakraLink as={Link} href={route('login')} color="indigo.500" fontWeight="bold">
                            Login here
                        </ChakraLink>
                    </Text>
                </Box>
            </Container>
        </Box>
    );
}
