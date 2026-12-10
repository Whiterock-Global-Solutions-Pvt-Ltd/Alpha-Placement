from rest_framework.pagination import PageNumberPagination


class StandardPagination(PageNumberPagination):
    """50 per page by default; ?page_size= up to 1000 and ?page= to move through results."""

    page_size = 50
    page_size_query_param = "page_size"
    max_page_size = 1000
