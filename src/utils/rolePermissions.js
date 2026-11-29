/**
 * Role-based access control (RBAC) system
 * Defines user roles, permissions, and authorization logic
 */

export const USER_ROLES = {
  CUSTOMER_CARE: 'customercare',
  COMPLAINTS_MANAGEMENT: 'complaintsmanagement',
  CUSTOMER_SERVICE: 'customerservice',
};

export const ROLE_PERMISSIONS = {
  [USER_ROLES.CUSTOMER_CARE]: {
    name: 'Customer Care',
    description: 'Can only register complaints',
    permissions: {
      viewComplaintForm: true,
      registerComplaint: true,
      viewComplaints: false,
      viewAnalytics: false,
      deleteComplaint: false,
      viewUserActivity: false,
      manageUsers: false,
      investigateComplaints: false,
      editComplaint: false,
    },
  },
  [USER_ROLES.COMPLAINTS_MANAGEMENT]: {
    name: 'Complaints Management',
    description: 'Can view all forms but cannot delete complaints',
    permissions: {
      viewComplaintForm: true,
      registerComplaint: true,
      viewComplaints: true,
      viewAnalytics: true,
      deleteComplaint: false,
      viewUserActivity: false,
      manageUsers: false,
      investigateComplaints: true,
      editComplaint: true,
    },
  },
  [USER_ROLES.CUSTOMER_SERVICE]: {
    name: 'Customer Service',
    description: 'Full access to system including user activity monitoring',
    permissions: {
      viewComplaintForm: true,
      registerComplaint: true,
      viewComplaints: true,
      viewAnalytics: true,
      deleteComplaint: true,
      viewUserActivity: true,
      manageUsers: true,
      investigateComplaints: true,
      editComplaint: true,
    },
  },
};

/**
 * Get permissions for a specific role
 */
export function getRolePermissions(role) {
  return ROLE_PERMISSIONS[role] || null;
}

/**
 * Check if user has a specific permission
 */
export function hasPermission(role, permission) {
  const permissions = getRolePermissions(role);
  if (!permissions) return false;
  return permissions.permissions[permission] === true;
}

/**
 * Get visible routes for a role
 */
export function getVisibleRoutes(role) {
  const routes = [];
  const permissions = getRolePermissions(role);
  
  if (!permissions) return routes;
  
  const { 
    registerComplaint, 
    viewComplaints, 
    viewAnalytics, 
    viewUserActivity 
  } = permissions.permissions;
  
  if (registerComplaint) {
    routes.push({
      name: 'Register Complaint',
      path: '/complaint-form',
    });
  }
  
  if (viewComplaints) {
    routes.push({
      name: 'Investigate Complaints',
      path: '/complaints',
    });
  }
  
  if (viewAnalytics) {
    routes.push({
      name: 'Analytics',
      path: '/analytics',
    });
  }
  
  if (viewUserActivity) {
    routes.push({
      name: 'User Activity',
      path: '/user-activity',
    });
  }
  
  return routes;
}

/**
 * Check if user can delete complaint
 */
export function canDeleteComplaint(role) {
  return hasPermission(role, 'deleteComplaint');
}

/**
 * Check if user can view analytics
 */
export function canViewAnalytics(role) {
  return hasPermission(role, 'viewAnalytics');
}

/**
 * Check if user is service admin (full access)
 */
export function isServiceAdmin(role) {
  return role === USER_ROLES.CUSTOMER_SERVICE;
}
