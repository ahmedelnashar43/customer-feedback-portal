import React, { useMemo } from 'react';
import { sortUserActivityEntries } from 'utils/userActivityUtils';
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  useColorModeValue,
  Heading,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  VStack,
  HStack,
  Text,
} from '@chakra-ui/react';
import Card from 'components/card/Card';
import PageHeader from 'components/layout/PageHeader';
import { useUserActivity } from 'contexts/UserActivityContext';
import { useLanguage } from 'contexts/LanguageContext';
import { t } from 'utils/i18n';

function UserActivityDashboard() {
  const { language } = useLanguage();
  const { onlineUsers, getAllUserActivity } = useUserActivity();
  const textColor = useColorModeValue('navy.700', 'white');
  const tableHeaderBg = useColorModeValue('gray.50', 'navy.700');
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.200');
  const statLabelColor = useColorModeValue('gray.600', 'gray.400');
  const onlineStatNumberColor = useColorModeValue('green.600', 'green.300');
  const totalStatNumberColor = useColorModeValue('blue.600', 'blue.300');
  const offlineStatNumberColor = useColorModeValue('red.600', 'red.300');
  const emptyTextColor = useColorModeValue('gray.600', 'gray.400');

  const userActivity = getAllUserActivity();
  const allUsers = useMemo(() => sortUserActivityEntries(Object.values(userActivity)), [userActivity]);

  const stats = useMemo(() => {
    return {
      totalUsers: allUsers.length,
      onlineCount: onlineUsers.length,
      offlineCount: allUsers.length - onlineUsers.length,
    };
  }, [allUsers, onlineUsers]);

  const formatTime = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US');
  };

  const getStatusColor = (user) => {
    if (!user.lastActivityTime) return 'gray';
    
    const lastActivity = new Date(user.lastActivityTime);
    const now = new Date();
    const minutesAgo = (now - lastActivity) / (1000 * 60);
    
    if (minutesAgo < 5) return 'green';
    if (minutesAgo < 15) return 'yellow';
    return 'red';
  };

  return (
    <Box w="100%">
      <PageHeader title={t('activity.userActivity', language)} />

      {/* Statistics Cards */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
        <Card p={6}>
          <Stat>
            <StatLabel color={statLabelColor}>
              {t('activity.onlineUsers', language)}
            </StatLabel>
            <StatNumber color={onlineStatNumberColor} fontSize="32px">
              {stats.onlineCount}
            </StatNumber>
          </Stat>
        </Card>

        <Card p={6}>
          <Stat>
            <StatLabel color={statLabelColor}>
              Total Users
            </StatLabel>
            <StatNumber color={totalStatNumberColor} fontSize="32px">
              {stats.totalUsers}
            </StatNumber>
          </Stat>
        </Card>

        <Card p={6}>
          <Stat>
            <StatLabel color={statLabelColor}>
              Offline
            </StatLabel>
            <StatNumber color={offlineStatNumberColor} fontSize="32px">
              {stats.offlineCount}
            </StatNumber>
          </Stat>
        </Card>
      </SimpleGrid>

      {/* Online Users List */}
      <Card p={6} mb={8}>
        <Heading size="md" mb={6} color={textColor}>
          {t('activity.onlineUsers', language)}
        </Heading>

        {onlineUsers.length > 0 ? (
          <Box overflowX="auto">
            <Table variant="simple" size="sm">
              <Thead bg={tableHeaderBg}>
                <Tr>
                  <Th color={textColor}>{t('activity.email', language)}</Th>
                  <Th color={textColor}>{t('activity.role', language)}</Th>
                  <Th color={textColor}>{t('activity.status', language)}</Th>
                  <Th color={textColor}>{t('activity.lastActivityTime', language)}</Th>
                </Tr>
              </Thead>
              <Tbody>
                {onlineUsers.map((user) => (
                  <Tr key={user.email} borderBottom="1px" borderColor={borderColor}>
                    <Td color={textColor}>{user.email}</Td>
                    <Td>
                      <Badge colorScheme="blue" variant="subtle">
                        {user.role || 'User'}
                      </Badge>
                    </Td>
                    <Td>
                      <Badge colorScheme="green" variant="solid">
                        Online
                      </Badge>
                    </Td>
                    <Td color={textColor} fontSize="sm">
                      {formatTime(user.lastActivityTime)}
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Box>
        ) : (
          <Text color={emptyTextColor}>
            {t('activity.noUsersOnline', language)}
          </Text>
        )}
      </Card>

      {/* All Users Activity History */}
      <Card p={6}>
        <Heading size="md" mb={6} color={textColor}>
          {t('activity.lastActivity', language)}
        </Heading>

        {allUsers.length > 0 ? (
          <Box overflowX="auto">
            <Table variant="simple" size="sm">
              <Thead bg={tableHeaderBg}>
                <Tr>
                  <Th color={textColor}>{t('activity.email', language)}</Th>
                  <Th color={textColor}>{t('activity.userName', language)}</Th>
                  <Th color={textColor}>{t('activity.role', language)}</Th>
                  <Th color={textColor}>{t('activity.status', language)}</Th>
                  <Th color={textColor}>{t('activity.lastActivityTime', language)}</Th>
                </Tr>
              </Thead>
              <Tbody>
                {allUsers.map((user) => (
                  <Tr key={user.email} borderBottom="1px" borderColor={borderColor}>
                    <Td color={textColor}>{user.email}</Td>
                    <Td color={textColor}>{user.name}</Td>
                    <Td>
                      <Badge colorScheme="blue" variant="subtle">
                        {user.role || 'User'}
                      </Badge>
                    </Td>
                    <Td>
                      <Badge colorScheme={getStatusColor(user)}>
                        {getStatusColor(user) === 'green' ? 'Active' : 'Inactive'}
                      </Badge>
                    </Td>
                    <Td color={textColor} fontSize="sm">
                      {formatTime(user.lastActivityTime)}
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Box>
        ) : (
          <Text color={emptyTextColor}>
            No user activity recorded yet.
          </Text>
        )}
      </Card>
    </Box>
  );
}

export default UserActivityDashboard;
