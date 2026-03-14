# här backend kollar databasen och jämföra och returera och login och register funktionerna
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import User

from passlib.context import CryptContext

router = APIRouter()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_db():

    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


def hash_password(password: str):

    return pwd_context.hash(password)


def verify_password(plain, hashed):

    return pwd_context.verify(plain, hashed)


@router.post("/register")
def register(user: dict, db: Session = Depends(get_db)):

    hashed = hash_password(user["password"])

    new_user = User(
        first_name=user["first_name"],
        last_name=user["last_name"],
        username=user["username"],
        password=hashed
    )

    db.add(new_user)
    db.commit()

    return {"message": "user created"}


@router.post("/login")
def login(user: dict, db: Session = Depends(get_db)):

    db_user = db.query(User).filter(
        User.username == user["username"]
    ).first()

    if not db_user:
        raise HTTPException(status_code=400, detail="User not found")

    if not verify_password(user["password"], db_user.password):
        raise HTTPException(status_code=400, detail="Wrong password")

    return {
        "firstName": db_user.first_name,
        "lastName": db_user.last_name
    }