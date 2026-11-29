from fastapi import APIRouter
from redis import Redis
from redis.exceptions import RedisError
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.db.session import engine

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check():
    database_status = "ok"
    redis_status = "ok"

    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    except SQLAlchemyError:
        database_status = "unavailable"

    try:
        with Redis.from_url(
            settings.redis_url,
            socket_connect_timeout=2,
        ) as redis_client:
            redis_client.ping()
    except RedisError:
        redis_status = "unavailable"

    overall_status = (
        "ok"
        if database_status == "ok" and redis_status == "ok"
        else "degraded"
    )

    return {
        "status": overall_status,
        "database": database_status,
        "redis": redis_status,
    }
