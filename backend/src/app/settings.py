from typing import Union, List
from fastapi import status, HTTPException

from src.env import (
    is_local_environment,
    is_server_environment,
    get_clerk_issuer,
    get_clerk_jwks_url,
    get_clerk_secret_key,
    get_rate_limit_requests,
    get_rate_limit_window_seconds,
)


class Base:
    PORT: int = 8080
    WORKERS: int = 1
    VERSION = "1.0.0"
    ROOT: str = "/api/v1"
    CLERK_ISSUER: str = get_clerk_issuer()
    CLERK_JWKS_URL: str = get_clerk_jwks_url()
    CLERK_SECRET_KEY: str = get_clerk_secret_key()
    CORS_ALLOWED_ORIGINS: List[str]
    ENABLE_HSTS: bool
    RATE_LIMIT_REQUESTS: int
    RATE_LIMIT_WINDOW_SECONDS: int


class Local(Base):
    HOST: str = "127.0.0.1"
    DEBUG: bool = True
    RELOAD: bool = True
    ENABLE_DOCS: bool = True
    CORS_ALLOWED_ORIGINS = ["http://localhost:5173", "http://127.0.0.1:5173"]
    ENABLE_HSTS = False
    RATE_LIMIT_REQUESTS = get_rate_limit_requests()
    RATE_LIMIT_WINDOW_SECONDS = get_rate_limit_window_seconds()


class Server(Base):
    HOST: str = "0.0.0.0"
    DEBUG: bool = False
    RELOAD: bool = False
    ENABLE_DOCS: bool = False
    CORS_ALLOWED_ORIGINS = ["https://household-economics.pekafamily.com"]
    ENABLE_HSTS = True

    def __init__(self) -> None:
        self.RATE_LIMIT_REQUESTS = get_rate_limit_requests()
        self.RATE_LIMIT_WINDOW_SECONDS = get_rate_limit_window_seconds()


def get_settings() -> Union[Local, Server]:
    if is_local_environment():
        return Local()
    elif is_server_environment():
        return Server()
    else:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No environment was found in the environment variables.",
        )
