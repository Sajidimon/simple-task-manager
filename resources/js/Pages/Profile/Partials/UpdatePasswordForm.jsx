import { 
    Button, 
    FormControl, 
    FormLabel, 
    Input, 
    Stack, 
    Text, 
    FormErrorMessage, 
    Fade,
    Heading 
} from '@chakra-ui/react';
import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function UpdatePasswordForm() {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section>
            <Stack spacing={1} mb={6}>
                <Heading size="md">Update Password</Heading>
                <Text fontSize="sm" color="gray.500">
                    Ensure your account is using a long, random password to stay secure.
                </Text>
            </Stack>

            <form onSubmit={updatePassword}>
                <Stack spacing={4}>
                    <FormControl isInvalid={errors.current_password}>
                        <FormLabel>Current Password</FormLabel>
                        <Input
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            onChange={(e) => setData('current_password', e.target.value)}
                            type="password"
                            placeholder="Current Password"
                        />
                        <FormErrorMessage>{errors.current_password}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={errors.password}>
                        <FormLabel>New Password</FormLabel>
                        <Input
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            type="password"
                            placeholder="New Password"
                        />
                        <FormErrorMessage>{errors.password}</FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={errors.password_confirmation}>
                        <FormLabel>Confirm Password</FormLabel>
                        <Input
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            type="password"
                            placeholder="Confirm New Password"
                        />
                        <FormErrorMessage>{errors.password_confirmation}</FormErrorMessage>
                    </FormControl>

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
