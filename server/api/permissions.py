from rest_framework.permissions import SAFE_METHODS, BasePermission, IsAuthenticated


class IsAuthenticatedOrReadOnly(BasePermission):
    """GET/HEAD/OPTIONS for anyone; writes require auth."""

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated)


class PublicCreateAuthenticatedManage(BasePermission):
    """
    Allow anonymous create (POST) and public list/retrieve.
    Update/delete require authentication.
    """

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS or request.method == "POST":
            return True
        return bool(request.user and request.user.is_authenticated)


class PublicCreateAdminListDelete(BasePermission):
    """
    Anonymous can POST.
    Authenticated users can list/retrieve/delete.
    """

    def has_permission(self, request, view):
        if request.method == "POST":
            return True
        if request.method in SAFE_METHODS or request.method == "DELETE":
            return bool(request.user and request.user.is_authenticated)
        return bool(request.user and request.user.is_authenticated)


class AuthenticatedWrite(IsAuthenticated):
    """Alias for clarity on CMS write endpoints."""

    pass
