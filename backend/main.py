from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from datetime import datetime
from typing import List, Optional

# --- 1. VERİTABANI AYARLARI (SQLite) ---
SQLALCHEMY_DATABASE_URL = "sqlite:///./helpdesk.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- 2. VERİTABANI MODELLERİ (Tablolar) ---
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password = Column(String) # Normalde hashlenir, prototipte düz metin tutuyoruz şimdilik
    role = Column(String) # 'admin', 'agent', 'user'

class Ticket(Base):
    __tablename__ = "tickets"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String)
    status = Column(String, default="Open") # Open, In Progress, Closed
    priority = Column(String, default="Medium")
    created_at = Column(DateTime, default=datetime.now)
    owner_id = Column(Integer, ForeignKey("users.id"))
    
    owner = relationship("User", backref="tickets")

# Veritabanı tablolarını oluştur
Base.metadata.create_all(bind=engine)

# --- 3. PYDANTIC ŞEMALARI (Veri Doğrulama) ---
class TicketCreate(BaseModel):
    title: str
    description: str
    priority: str = "Medium"

class TicketOut(BaseModel):
    id: int
    title: str
    description: str
    status: str
    priority: str
    owner_id: int
    class Config:
        orm_mode = True

class UserLogin(BaseModel):
    username: str
    password: str

# --- 4. FASTAPI UYGULAMASI ---
app = FastAPI()

# CORS Ayarları (React ile haberleşebilmesi için şart)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Güvenlik için production'da spesifik domain girilir
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- 5. SEED DATA (Başlangıç Verileri) ---
@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    if not db.query(User).first():
        # Demo Kullanıcıları
        user1 = User(username="ahmet", password="123", role="user")
        user2 = User(username="admin", password="123", role="admin")
        db.add_all([user1, user2])
        db.commit()
        
        # Demo Ticket
        ticket1 = Ticket(title="Yazıcı Çalışmıyor", description="3. kattaki yazıcı kağıt sıkıştırdı.", owner_id=1, priority="High")
        db.add(ticket1)
        db.commit()
    db.close()

# --- 6. ENDPOINTLER (API Yolları) ---

# Login (Basit Simülasyon)
@app.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.username == user.username).first()
    if not db_user or db_user.password != user.password:
        raise HTTPException(status_code=400, detail="Hatalı kullanıcı adı veya şifre")
    return {"status": "success", "role": db_user.role, "user_id": db_user.id, "token": "fake-jwt-token"}

# Ticket Listeleme
@app.get("/tickets", response_model=List[TicketOut])
def read_tickets(db: Session = Depends(get_db)):
    return db.query(Ticket).all()

# Ticket Oluşturma
@app.post("/tickets", response_model=TicketOut)
def create_ticket(ticket: TicketCreate, user_id: int, db: Session = Depends(get_db)):
    db_ticket = Ticket(**ticket.dict(), owner_id=user_id)
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

# Ticket Detay
@app.get("/tickets/{ticket_id}", response_model=TicketOut)
def read_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if ticket is None:
        raise HTTPException(status_code=404, detail="Talep bulunamadı")
    return ticket