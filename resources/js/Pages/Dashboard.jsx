import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { 
    Box, 
    Button, 
    Container, 
    Flex, 
    Heading, 
    HStack, 
    Stack, 
    Text, 
    useColorModeValue, 
    SimpleGrid,
    Badge,
    VStack,
    IconButton,
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalCloseButton,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    Select,
    FormErrorMessage,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Card,
    CardBody
} from '@chakra-ui/react';
import { FiPlus, FiMoreVertical, FiTrash2, FiEdit2 } from 'react-icons/fi';
import { useState } from 'react';

export default function Dashboard({ auth, tasks }) {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [editingTask, setEditingTask] = useState(null);

    const { data, setData, post, patch, delete: destroy, processing, errors, reset } = useForm({
        title: '',
        description: '',
        status: 'pending',
    });

    const openCreateModal = () => {
        setEditingTask(null);
        reset();
        onOpen();
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setData({
            title: task.title,
            description: task.description || '',
            status: task.status,
        });
        onOpen();
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingTask) {
            patch(route('tasks.update', editingTask.id), {
                onSuccess: () => onClose(),
            });
        } else {
            post(route('tasks.store'), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
            });
        }
    };

    const deleteTask = (id) => {
        if (confirm('Are you sure you want to delete this task?')) {
            destroy(route('tasks.destroy', id));
        }
    };

    const columns = [
        { id: 'pending', title: 'To Do', color: 'orange' },
        { id: 'in_progress', title: 'In Progress', color: 'blue' },
        { id: 'completed', title: 'Completed', color: 'green' },
    ];

    const bgApp = useColorModeValue('gray.50', 'gray.900');
    const columnBg = useColorModeValue('gray.100', 'gray.800');

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<Heading size="md">Tasks Dashboard</Heading>}
        >
            <Head title="Dashboard" />

            <Box bg={bgApp} minH="calc(100vh - 64px)" py={8}>
                <Container maxW="container.xl">
                    <Flex justify="space-between" align="center" mb={8}>
                        <VStack align="start" spacing={0}>
                            <Heading size="lg">My Tasks</Heading>
                            <Text color="gray.500">Manage and track your team's progress</Text>
                        </VStack>
                        <Button 
                            leftIcon={<FiPlus />} 
                            colorScheme="indigo" 
                            onClick={openCreateModal}
                            shadow="md"
                        >
                            New Task
                        </Button>
                    </Flex>

                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                        {columns.map((column) => (
                            <Box 
                                key={column.id} 
                                bg={columnBg} 
                                p={4} 
                                rounded="xl" 
                                minH="500px"
                                shadow="inner"
                            >
                                <HStack justify="space-between" mb={4}>
                                    <HStack>
                                        <Badge colorScheme={column.color} px={2} rounded="full">
                                            {tasks.filter(t => t.status === column.id).length}
                                        </Badge>
                                        <Heading size="sm" textTransform="uppercase" letterSpacing="wider">
                                            {column.title}
                                        </Heading>
                                    </HStack>
                                </HStack>

                                <Stack spacing={4}>
                                    {tasks.filter(t => t.status === column.id).map((task) => (
                                        <TaskCard 
                                            key={task.id} 
                                            task={task} 
                                            onEdit={() => openEditModal(task)}
                                            onDelete={() => deleteTask(task.id)}
                                        />
                                    ))}
                                </Stack>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>

            <Modal isOpen={isOpen} onClose={onClose} size="lg">
                <ModalOverlay backdropFilter="blur(4px)" />
                <ModalContent rounded="xl">
                    <form onSubmit={submit}>
                        <ModalHeader>{editingTask ? 'Edit Task' : 'Create New Task'}</ModalHeader>
                        <ModalCloseButton />
                        <ModalBody pb={6}>
                            <VStack spacing={4}>
                                <FormControl isInvalid={errors.title}>
                                    <FormLabel>Title</FormLabel>
                                    <Input 
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="What needs to be done?"
                                        autoFocus
                                    />
                                    <FormErrorMessage>{errors.title}</FormErrorMessage>
                                </FormControl>

                                <FormControl isInvalid={errors.description}>
                                    <FormLabel>Description</FormLabel>
                                    <Textarea 
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Add more details..."
                                        rows={4}
                                    />
                                    <FormErrorMessage>{errors.description}</FormErrorMessage>
                                </FormControl>

                                <FormControl isInvalid={errors.status}>
                                    <FormLabel>Status</FormLabel>
                                    <Select 
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                    >
                                        <option value="pending">To Do</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                    </Select>
                                    <FormErrorMessage>{errors.status}</FormErrorMessage>
                                </FormControl>
                            </VStack>
                        </ModalBody>

                        <ModalFooter bg={useColorModeValue('gray.50', 'gray.700')} borderBottomRadius="xl">
                            <Button mr={3} onClick={onClose}>Cancel</Button>
                            <Button 
                                colorScheme="indigo" 
                                type="submit" 
                                isLoading={processing}
                            >
                                {editingTask ? 'Save Changes' : 'Create Task'}
                            </Button>
                        </ModalFooter>
                    </form>
                </ModalContent>
            </Modal>
        </AuthenticatedLayout>
    );
}

const TaskCard = ({ task, onEdit, onDelete }) => {
    return (
        <Card 
            variant="elevated" 
            shadow="sm" 
            _hover={{ shadow: 'md', transform: 'translateY(-2px)' }} 
            transition="all 0.2s"
            rounded="lg"
        >
            <CardBody p={4}>
                <Flex justify="space-between" align="start">
                    <Heading size="xs" mb={2} noOfLines={2}>
                        {task.title}
                    </Heading>
                    <Menu>
                        <MenuButton 
                            as={IconButton} 
                            icon={<FiMoreVertical />} 
                            variant="ghost" 
                            size="xs"
                        />
                        <MenuList size="sm">
                            <MenuItem icon={<FiEdit2 />} onClick={onEdit}>Edit</MenuItem>
                            <MenuItem icon={<FiTrash2 />} color="red.500" onClick={onDelete}>Delete</MenuItem>
                        </MenuList>
                    </Menu>
                </Flex>
                <Text fontSize="sm" color="gray.500" noOfLines={3}>
                    {task.description || 'No description provided.'}
                </Text>
            </CardBody>
        </Card>
    );
};
