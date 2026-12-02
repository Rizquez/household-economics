import os
from typing import Tuple
from dotenv import load_dotenv

load_dotenv(override=True)


def _get_environment() -> str:
    return os.getenv("ENVIRONMENT", "undefined")


def _get_required_positive_int(key: str, default: int) -> int:
    value = os.getenv(key=key, default=default)

    try:
        parsed_value = int(value)
    except ValueError as ex:
        raise RuntimeError(f"Environment variable {key} must be an integer.") from ex

    if parsed_value <= 0:
        raise RuntimeError(f"Environment variable {key} must be greater than zero.")

    return parsed_value


def get_clerk_issuer() -> str:
    return os.getenv("CLERK_ISSUER", "undefined")


def get_clerk_jwks_url() -> str:
    return os.getenv("CLERK_JWKS_URL", "undefined")


def get_clerk_secret_key() -> str:
    return os.getenv("CLERK_SECRET_KEY", "undefined")


def get_email_service_id() -> str:
    return os.getenv("EMAIL_SERVICE_ID", "undefined")


def get_email_new_user_template_id() -> str:
    return os.getenv("EMAIL_NEW_USER_TEMPLATE_ID", "undefined")


def get_email_family_invitation_template_id() -> str:
    return os.getenv("EMAIL_FAMILY_INVITATION_TEMPLATE_ID", "undefined")


def get_email_user_id() -> str:
    return os.getenv("EMAIL_USER_ID", "undefined")


def get_email_private_key() -> str:
    return os.getenv("EMAIL_PRIVATE_KEY", "undefined")


def is_local_environment() -> bool:
    return _get_environment() == "LOCAL"


def is_server_environment() -> bool:
    return _get_environment() == "SERVER"


def get_rate_limit_requests() -> int:
    return _get_required_positive_int("RATE_LIMIT_REQUESTS", 120)


def get_rate_limit_window_seconds() -> int:
    return _get_required_positive_int("RATE_LIMIT_WINDOW_SECONDS", 60)


def get_trusted_proxy_ips() -> Tuple[str, ...]:
    value = os.getenv("TRUSTED_PROXY_IPS", "")
    
    return tuple(
        proxy_ip.strip()
        for proxy_ip in value.split(",")
        if proxy_ip.strip()
    )

