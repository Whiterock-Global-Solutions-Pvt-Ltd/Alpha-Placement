import django_filters

from .models import Job


class JobFilter(django_filters.FilterSet):
    country = django_filters.CharFilter(lookup_expr="iexact")
    industry = django_filters.CharFilter(lookup_expr="iexact")
    contract = django_filters.CharFilter(lookup_expr="iexact")

    class Meta:
        model = Job
        fields = ["country", "industry", "contract"]


class AdminJobFilter(JobFilter):
    class Meta(JobFilter.Meta):
        fields = JobFilter.Meta.fields + ["status", "employer"]
