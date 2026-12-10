from rest_framework import serializers

from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    audience = serializers.ChoiceField(choices=[("employee", "Employee"), ("employer", "Employer")])
    name = serializers.CharField(min_length=2, max_length=120, error_messages={
        "required": "Please enter your name.", "blank": "Please enter your name.", "min_length": "Please enter your name.",
    })
    email = serializers.EmailField(required=False, allow_blank=True, error_messages={"invalid": "Please check your email address."})

    class Meta:
        model = Enquiry
        fields = ["id", "audience", "name", "company", "email", "phone", "country", "topic", "message", "status", "created_at"]
        read_only_fields = ["id", "status", "created_at"]

    def validate(self, attrs):
        if len(attrs.get("phone", "")) < 6 and not attrs.get("email"):
            raise serializers.ValidationError("Please enter a phone number or email so we can reply.")
        if attrs["audience"] == "employer" and not attrs.get("company"):
            raise serializers.ValidationError({"company": "Please enter your company name."})
        return attrs


class AdminEnquirySerializer(EnquirySerializer):
    class Meta(EnquirySerializer.Meta):
        read_only_fields = [f for f in EnquirySerializer.Meta.fields if f != "status"]
