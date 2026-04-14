import { 
    Button, 
    FormControl, 
    FormLabel, 
    Input, 
    Stack, 
    Text, 
    FormErrorMessage, 
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalCloseButton,
    Heading 
} from '@chakra-ui/react';
import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function DeleteUserForm() {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        onClose();
        clearErrors();
        reset();
    };

    return (
        <section>
            <Stack spacing={1} mb={6}>
                <Heading size="md">Delete Account</Heading>
                <Text fontSize="sm" color="gray.500">
                    Once your account is deleted, all of its resources and data will be permanently deleted.
                </Text>
            </Stack>

            <Button colorScheme="red" onClick={onOpen}>
                Delete Account
            </Button>

            <Modal isOpen={isOpen} onClose={closeModal}>
                <ModalOverlay backdropFilter="blur(4px)" />
                <ModalContent rounded="xl">
                    <form onSubmit={deleteUser}>
                        <ModalHeader>Are you sure you want to delete your account?</ModalHeader>
                        <ModalCloseButton />
                        <ModalBody pb={6}>
                            <Text fontSize="sm" color="gray.500" mb={4}>
                                Once your account is deleted, all of its resources and data will be permanently deleted. 
                                Please enter your password to confirm you would like to permanently delete your account.
                            </Text>

                            <FormControl isInvalid={errors.password}>
                                <FormLabel>Password</FormLabel>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    ref={passwordInput}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Confirm password to delete"
                                />
                                <FormErrorMessage>{errors.password}</FormErrorMessage>
                            </FormControl>
                        </ModalBody>

                        <ModalFooter bg="gray.50" borderBottomRadius="xl">
                            <Button mr={3} onClick={closeModal}>
                                Cancel
                            </Button>
                            <Button colorScheme="red" type="submit" isLoading={processing}>
                                Delete Account
                            </Button>
                        </ModalFooter>
                    </form>
                </ModalContent>
            </Modal>
        </section>
    );
}
