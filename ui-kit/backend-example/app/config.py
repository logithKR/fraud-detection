import os

class Config:
  SECRET_KEY = os.getenv("SECRET_KEY", "starter-kit-secret-key-super-secure-12345")
  ALGORITHM = "HS256"
  ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24
  DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./app.db")

config = Config()
