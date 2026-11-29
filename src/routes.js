import React from 'react';
import { Icon } from '@chakra-ui/react';
import {
  MdAddCircleOutline,
  MdBarChart,
  MdAssignment,
  MdLock,
  MdPeople,
} from 'react-icons/md';

import ComplaintForm from 'views/complaints/form';
import ComplaintsList from 'views/complaints/list';
import ComplaintsAnalytics from 'views/complaints/analytics';
import PublicAnalytics from 'views/public/analytics';
import SignIn from 'views/auth/signIn';
import UserActivityDashboard from 'views/admin/userActivity';
import { USER_ROLES } from 'utils/rolePermissions';

const routes = [
  {
    name: 'Register Complaint',
    layout: '/admin',
    path: '/complaint-form',
    icon: (
      <Icon
        as={MdAddCircleOutline}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <ComplaintForm />,
    requiredRoles: [USER_ROLES.CUSTOMER_CARE, USER_ROLES.COMPLAINTS_MANAGEMENT, USER_ROLES.CUSTOMER_SERVICE],
  },
  {
    name: 'Investigate Complaints',
    layout: '/admin',
    path: '/complaints',
    icon: <Icon as={MdAssignment} width="20px" height="20px" color="inherit" />,
    component: <ComplaintsList />,
    requiredRoles: [USER_ROLES.COMPLAINTS_MANAGEMENT, USER_ROLES.CUSTOMER_SERVICE],
  },
  {
    name: 'Analytics',
    layout: '/admin',
    path: '/analytics',
    icon: <Icon as={MdBarChart} width="20px" height="20px" color="inherit" />,
    component: <ComplaintsAnalytics />,
    requiredRoles: [USER_ROLES.COMPLAINTS_MANAGEMENT, USER_ROLES.CUSTOMER_SERVICE],
  },
  {
    name: 'Customer Analytics',
    layout: '/admin',
    path: '/customer-analytics',
    icon: <Icon as={MdBarChart} width="20px" height="20px" color="inherit" />,
    component: <PublicAnalytics />,
    requiredRoles: [USER_ROLES.CUSTOMER_CARE, USER_ROLES.COMPLAINTS_MANAGEMENT, USER_ROLES.CUSTOMER_SERVICE],
  },
  {
    name: 'User Activity',
    layout: '/admin',
    path: '/user-activity',
    icon: <Icon as={MdPeople} width="20px" height="20px" color="inherit" />,
    component: <UserActivityDashboard />,
    requiredRoles: [USER_ROLES.CUSTOMER_SERVICE],
  },
  {
    name: 'Sign In',
    layout: '/auth',
    path: '/sign-in',
    icon: <Icon as={MdLock} width="20px" height="20px" color="inherit" />,
    component: <SignIn />,
    hidden: true,
  },
];

export default routes;
