import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { 
    Box, 
    Container, 
    Heading, 
    Stack, 
    VStack, 
    useColorModeValue 
} from '@chakra-ui/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ auth, mustVerifyEmail, status }) {
    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<Heading size="md">Profile Settings</Heading>}
        >
            <Head title="Profile" />

            <Box py={12} bg={useColorModeValue('gray.50', 'gray.900')} minH="calc(100vh - 64px)">
                <Container maxW="container.md">
                    <Stack spacing={8}>
                        <Box 
                            p={{ base: 4, sm: 8 }} 
                            bg={bg} 
                            shadow="sm" 
                            rounded="xl" 
                            borderWidth="1px" 
                            borderColor={borderColor}
                        >
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                            />
                        </Box>

                        <Box 
                            p={{ base: 4, sm: 8 }} 
                            bg={bg} 
                            shadow="sm" 
                            rounded="xl" 
                            borderWidth="1px" 
                            borderColor={borderColor}
                        >
                            <UpdatePasswordForm />
                        </Box>

                        <Box 
                            p={{ base: 4, sm: 8 }} 
                            bg={bg} 
                            shadow="sm" 
                            rounded="xl" 
                            borderWidth="1px" 
                            borderColor={borderColor}
                        >
                            <DeleteUserForm />
                        </Box>
                    </Stack>
                </Container>
            </Box>
        </AuthenticatedLayout>
    );
}
