import {
  Avatar,
  Button,
  Flex,
  Icon,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useColorModeValue,
  useColorMode,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { SearchBar } from 'components/navbar/searchBar/SearchBar';
import { SidebarResponsive } from 'components/sidebar/Sidebar';
import PropTypes from 'prop-types';
import React, { useContext, useState } from 'react';
import { SidebarContext } from 'contexts/SidebarContext';
import { IoMenuOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';
import { IoMdMoon, IoMdSunny } from 'react-icons/io';
import routes from 'routes';
import { enablePublicIntake } from 'services/publicComplaints';

export default function HeaderLinks(props) {
  const { secondary } = props;
  const { toggleSidebar: sidebarHidden, setToggleSidebar } = useContext(SidebarContext) || {};
  const { colorMode, toggleColorMode } = useColorMode();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [feedbackLink, setFeedbackLink] = useState('');

  const handleShareFeedback = async () => {
    if (!user?.uid) return;
    try {
      await enablePublicIntake(user.uid);
      setFeedbackLink(new URL(`/feedback/${encodeURIComponent(user.uid)}`, window.location.origin).href);
      onOpen();
    } catch {
      toast({ title: 'Could not create the feedback link', status: 'error', isClosable: true });
    }
  };

  const copyFeedbackLink = async () => {
    try {
      await navigator.clipboard.writeText(feedbackLink);
      toast({ title: 'Feedback link copied', status: 'success' });
    } catch {
      toast({ title: 'Select and copy the link from the field.', status: 'info' });
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/auth/sign-in', { replace: true });
  };

  const navbarIcon = useColorModeValue('gray.400', 'white');
  const menuBg = useColorModeValue('white', 'navy.800');
  const textColor = useColorModeValue('secondaryGray.900', 'white');
  const borderColor = useColorModeValue('#E6ECFA', 'rgba(135, 140, 189, 0.3)');
  const shadow = useColorModeValue(
    '14px 17px 40px 4px rgba(112, 144, 176, 0.12)',
    '14px 17px 40px 4px rgba(112, 144, 176, 0.06)',
  );

  return (
    <Flex
      w={{ sm: '100%', md: 'auto' }}
      alignItems="center"
      flexDirection="row"
      bg={menuBg}
      flexWrap={secondary ? { base: 'wrap', md: 'nowrap' } : 'unset'}
      p="10px"
      borderRadius="30px"
      boxShadow={shadow}
    >
      <SearchBar
        mb={() => {
          if (secondary) return { base: '10px', md: 'unset' };
          return 'unset';
        }}
        me="10px"
        borderRadius="30px"
      />
      <SidebarResponsive routes={routes} />
      {setToggleSidebar && (
        <IconButton
          display={{ base: 'none', xl: 'inline-flex' }}
          variant="ghost" size="sm" icon={<IoMenuOutline />}
          aria-label={sidebarHidden ? 'Show sidebar' : 'Hide sidebar'}
          aria-expanded={!sidebarHidden}
          aria-controls={sidebarHidden ? undefined : 'desktop-staff-sidebar'}
          onClick={() => setToggleSidebar((hidden) => !hidden)}
        />
      )}
      <Button
        variant="no-hover"
        bg="transparent"
        p="0px"
        minW="unset"
        minH="unset"
        h="18px"
        w="max-content"
        onClick={toggleColorMode}
      >
        <Icon
          me="10px"
          h="18px"
          w="18px"
          color={navbarIcon}
          as={colorMode === 'light' ? IoMdMoon : IoMdSunny}
        />
      </Button>
      <Menu>
        <MenuButton p="0px">
          <Avatar
            _hover={{ cursor: 'pointer' }}
            color="white"
            name={user?.displayName || user?.email || 'User'}
            src={user?.photoURL || undefined}
            bg="brand.500"
            size="sm"
            w="40px"
            h="40px"
          />
        </MenuButton>
        <MenuList
          boxShadow={shadow}
          p="0px"
          mt="10px"
          borderRadius="20px"
          bg={menuBg}
          border="none"
        >
          <Flex w="100%" mb="0px">
            <Text
              ps="20px"
              pt="16px"
              pb="10px"
              w="100%"
              borderBottom="1px solid"
              borderColor={borderColor}
              fontSize="sm"
              fontWeight="700"
              color={textColor}
            >
              {user?.displayName || user?.email || 'User'}
            </Text>
          </Flex>
          <Flex flexDirection="column" p="10px">
            <MenuItem onClick={handleShareFeedback}>Share feedback form</MenuItem>
            <MenuItem
              _hover={{ bg: 'none' }}
              _focus={{ bg: 'none' }}
              color="red.400"
              borderRadius="8px"
              px="14px"
              onClick={handleLogout}
            >
              <Text fontSize="sm">Log out</Text>
            </MenuItem>
          </Flex>
        </MenuList>
      </Menu>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Your public feedback form</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <Text mb={4}>Anyone with this link can submit feedback to your workspace.</Text>
            <Input aria-label="Public feedback URL" value={feedbackLink} isReadOnly onFocus={(event) => event.target.select()} />
            <Button mt={4} variant="brand" onClick={copyFeedbackLink}>Copy link</Button>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Flex>
  );
}

HeaderLinks.propTypes = {
  variant: PropTypes.string,
  fixed: PropTypes.bool,
  secondary: PropTypes.bool,
  onOpen: PropTypes.func,
};
