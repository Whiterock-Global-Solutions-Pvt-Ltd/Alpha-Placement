from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator

MAX_DOCUMENT_MB = 5

document_extension_validator = FileExtensionValidator(["pdf", "doc", "docx"])
image_extension_validator = FileExtensionValidator(["jpg", "jpeg", "png", "webp"])
image_or_pdf_validator = FileExtensionValidator(["pdf", "jpg", "jpeg", "png"])


def validate_file_size(file):
    if file.size > MAX_DOCUMENT_MB * 1024 * 1024:
        raise ValidationError(f"File too large. Maximum size is {MAX_DOCUMENT_MB} MB.")


class LettersAndNumbersValidator:
    """Same rule as the frontend: a password needs letters and numbers."""

    def validate(self, password, user=None):
        if not any(c.isalpha() for c in password) or not any(c.isdigit() for c in password):
            raise ValidationError("Password must contain letters and numbers.", code="password_letters_numbers")

    def get_help_text(self):
        return "Your password must contain letters and numbers."


def messages(text):
    """Use one friendly message for a field's required / blank / too-short errors."""
    return {"required": text, "blank": text, "min_length": text, "null": text}
