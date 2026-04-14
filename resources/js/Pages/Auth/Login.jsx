import { useEffect } from 'react';
import { 
    Box, 
    Button, 
    Checkbox, 
    Container, 
    FormControl, 
    FormLabel, 
    Heading, 
    Input, 
    Stack, 
    Text, 
    Link as ChakraLink,
    useColorModeValue,
    FormErrorMessage,
    Alert,
    AlertIcon
} from '@chakra-ui/react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <Box 
            minH="100vh" 
            display="flex" 
            alignItems="center" 
            justifyContent="center"
            bg={useColorModeValue('gray.50', 'gray.900')}
        >
            <Head title="Log in" />
            
            <Container maxW="md">
                <Box 
                    p={8} 
                    bg={useColorModeValue('white', 'gray.800')} 
                    boxShadow="xl" 
                    rounded="xl"
                    borderWidth={1}
                >
                    <Stack spacing={4} mb={8} textAlign="center">
                        <Heading size="xl" color="indigo.500">Welcome Back</Heading>
                        <Text color="gray.500">Please enter your details to sign in.</Text>
                    </Stack>

                    {status && (
                        <Alert status="success" mb={4} rounded="md">
                            <AlertIcon />
                            {status}
                        </Alert>
                    )}

                    <form onSubmit={submit}>
                        <Stack spacing={4}>
                            <FormControl isInvalid={errors.email}>
                                <FormLabel>Email</FormLabel>
                                <Input 
                                    type="email" 
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="your-email@example.com"
                                    autoFocus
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

                            <Stack direction="row" align="center" justify="space-between">
                                <Checkbox 
                                    isChecked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    colorScheme="indigo"
                                >
                                    Remember me
                                </Checkbox>
                                {canResetPassword && (
                                    <ChakraLink 
                                        as={Link} 
                                        href={route('password.request')}
                                        color="indigo.500"
                                        fontSize="sm"
                                    >
                                        Forgot password?
                                    </ChakraLink>
                                )}
                            </Stack>

                            <Button 
                                type="submit" 
                                colorScheme="indigo" 
                                size="lg" 
                                fontSize="md"
                                isLoading={processing}
                            >
                                Sign In
                            </Button>
                        </Stack>
                    </form>

                    <Text mt={6} textAlign="center" color="gray.500">
                        Don't have an account?{' '}
                        <ChakraLink as={Link} href={route('register')} color="indigo.500" fontWeight="bold">
                            Register now
                        </ChakraLink>
                    </Text>
                </Box>
            </Container>
        </Box>
    );
}
