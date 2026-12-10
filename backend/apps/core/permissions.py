from rest_framework.permissions import BasePermission

from .choices import Role


class _RolePermission(BasePermission):
    role = None

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.role == self.role)


class IsEmployee(_RolePermission):
    role = Role.EMPLOYEE
    message = "Employee access only."


class IsEmployer(_RolePermission):
    role = Role.EMPLOYER
    message = "Employer access only."


class IsAdminRole(BasePermission):
    message = "Admin access only."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.is_admin_role)
