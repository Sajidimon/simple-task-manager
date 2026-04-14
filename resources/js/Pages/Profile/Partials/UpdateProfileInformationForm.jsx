import { 
    Box, 
    Button, 
    FormControl, 
    FormLabel, 
    Input, 
    Stack, 
    Text, 
    useColorModeValue, 
    FormErrorMessage, 
    Alert, 
    AlertIcon,
    Fade,
    Heading
} from '@chakra-ui/react';
import { Link, useForm, usePage } from '@inertiajs/react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <section>
            <Stack spacing={1} mb={6}>
                <Heading size="md">Profile Information</Heading>
                <Text fontSize="sm" color="gray.500">
                    Update your account's profile information and email address.
                </Text>
            </Stack>

            <form onSubmit={submit}>
                <Stack spacing={4}>
                    <FormControl isInvalid={errors.name}>
                        <FormLabel>Name</FormLabel>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Your Name"
                        />
                        <FormErrorMessage>{errors.name}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={errors.email}>
                        <FormLabel>Email</FormLabel>
                        <Input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="your-email@example.com"
                        />
                        <FormErrorMessage>{errors.email}</FormErrorMessage>
                    </FormControl>

                    {mustVerifyEmail && user.email_verified_at === null && (
                        <Box>
                            <Text fontSize="sm" color="gray.600">
                                Your email address is unverified.{' '}
                                <Link
                                    href={route('verification.send')}
                                    method="post"
                                    as="button"
                                    style={{ textDecoration: 'underline', color: '#6366f1' }}
                                >
                                    Click here to re-send the verification email.
                                </Link>
                            </Text>

                            {status === 'verification-link-sent' && (
                                <Alert status="success" mt={2} rounded="md">
                                    <AlertIcon />
                                    A new verification link has been sent to your email address.
                                </Alert>
                            )}
                        </Box>
                    )}

                    <Stack direction="row" align="center" spacing={4}>
                        <Button
                            type="submit"
                            colorScheme="indigo"
                            isLoading={processing}
                        >
                            Save
                        </Button>

                        <Fade in={recentlySuccessful}>
                            <Text fontSize="sm" color="gray.500">
                                Saved.
                            </Text>
                        </Fade>
                    </Stack>
                </Stack>
            </form>
        </section>
    );
}
