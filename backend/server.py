from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Drama(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    thumbnail: str
    videoUrl: str
    duration: int  # in seconds
    category: str
    views: int = 0
    uploadDate: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    cast: Optional[List[str]] = []
    rating: float = 0.0

class DramaCreate(BaseModel):
    title: str
    description: str
    thumbnail: str
    videoUrl: str
    duration: int
    category: str
    cast: Optional[List[str]] = []

class Category(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    dramaCount: int = 0

class CategoryCreate(BaseModel):
    name: str

class Analytics(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    totalDramas: int
    activeViewers: int
    totalViews: int
    dramaUploads: int
    platformStats: dict
    countryStats: List[dict]


# Drama Routes
@api_router.post("/dramas", response_model=Drama)
async def create_drama(input: DramaCreate):
    drama_dict = input.model_dump()
    drama_obj = Drama(**drama_dict)
    
    doc = drama_obj.model_dump()
    doc['uploadDate'] = doc['uploadDate'].isoformat()
    
    await db.dramas.insert_one(doc)
    return drama_obj

@api_router.get("/dramas", response_model=List[Drama])
async def get_dramas():
    dramas = await db.dramas.find({}, {"_id": 0}).to_list(1000)
    
    for drama in dramas:
        if isinstance(drama['uploadDate'], str):
            drama['uploadDate'] = datetime.fromisoformat(drama['uploadDate'])
    
    return dramas

@api_router.get("/dramas/{drama_id}", response_model=Drama)
async def get_drama(drama_id: str):
    drama = await db.dramas.find_one({"id": drama_id}, {"_id": 0})
    if not drama:
        raise HTTPException(status_code=404, detail="Drama not found")
    
    if isinstance(drama['uploadDate'], str):
        drama['uploadDate'] = datetime.fromisoformat(drama['uploadDate'])
    
    return drama

@api_router.delete("/dramas/{drama_id}")
async def delete_drama(drama_id: str):
    result = await db.dramas.delete_one({"id": drama_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Drama not found")
    return {"message": "Drama deleted successfully"}


# Category Routes
@api_router.post("/categories", response_model=Category)
async def create_category(input: CategoryCreate):
    category_dict = input.model_dump()
    category_obj = Category(**category_dict)
    
    doc = category_obj.model_dump()
    await db.categories.insert_one(doc)
    return category_obj

@api_router.get("/categories", response_model=List[Category])
async def get_categories():
    categories = await db.categories.find({}, {"_id": 0}).to_list(1000)
    return categories


# Analytics Routes
@api_router.get("/analytics", response_model=Analytics)
async def get_analytics():
    # Mock analytics data
    analytics = Analytics(
        totalDramas=2847,
        activeViewers=28739,
        totalViews=3873312,
        dramaUploads=1081481,
        platformStats={
            "App": {"value": 59, "count": 2035423},
            "Web": {"value": 25, "count": 968328},
            "TV": {"value": 11, "count": 426064},
            "Tablet": {"value": 5, "count": 193660}
        },
        countryStats=[
            {"country": "United States", "percentage": 30, "viewers": 8622993},
            {"country": "United Kingdom", "percentage": 20, "viewers": 5748662},
            {"country": "Canada", "percentage": 20, "viewers": 5748662},
            {"country": "Australia", "percentage": 15, "viewers": 4311496},
            {"country": "Spain", "percentage": 15, "viewers": 4311496}
        ]
    )
    return analytics


# Add seed data route
@api_router.post("/seed")
async def seed_data():
    # Check if data already exists
    existing_dramas = await db.dramas.count_documents({})
    if existing_dramas > 0:
        return {"message": "Data already seeded"}
    
    # Seed categories
    categories_data = [
        {"id": str(uuid.uuid4()), "name": "Romance", "dramaCount": 156},
        {"id": str(uuid.uuid4()), "name": "Action", "dramaCount": 98},
        {"id": str(uuid.uuid4()), "name": "Comedy", "dramaCount": 124},
        {"id": str(uuid.uuid4()), "name": "Thriller", "dramaCount": 87},
        {"id": str(uuid.uuid4()), "name": "Fantasy", "dramaCount": 65}
    ]
    await db.categories.insert_many(categories_data)
    
    # Seed dramas
    dramas_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Love in the City",
            "description": "A heartwarming romance set in modern Tokyo",
            "thumbnail": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400",
            "videoUrl": "https://example.com/video1.mp4",
            "duration": 180,
            "category": "Romance",
            "views": 125000,
            "uploadDate": datetime.now(timezone.utc).isoformat(),
            "cast": ["Yuki Tanaka", "Hiro Sato"],
            "rating": 4.5
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Shadow Agent",
            "description": "An action-packed thriller about a secret agent",
            "thumbnail": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400",
            "videoUrl": "https://example.com/video2.mp4",
            "duration": 240,
            "category": "Action",
            "views": 98000,
            "uploadDate": datetime.now(timezone.utc).isoformat(),
            "cast": ["Jack Chen", "Sarah Lee"],
            "rating": 4.2
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Coffee Shop Tales",
            "description": "Hilarious mishaps at a neighborhood coffee shop",
            "thumbnail": "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400",
            "videoUrl": "https://example.com/video3.mp4",
            "duration": 150,
            "category": "Comedy",
            "views": 156000,
            "uploadDate": datetime.now(timezone.utc).isoformat(),
            "cast": ["Mike Johnson", "Emily Park"],
            "rating": 4.7
        },
        {
            "id": str(uuid.uuid4()),
            "title": "The Last Kingdom",
            "description": "Epic fantasy adventure in a magical realm",
            "thumbnail": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
            "videoUrl": "https://example.com/video4.mp4",
            "duration": 300,
            "category": "Fantasy",
            "views": 210000,
            "uploadDate": datetime.now(timezone.utc).isoformat(),
            "cast": ["Alex King", "Luna White"],
            "rating": 4.8
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Mystery at Midnight",
            "description": "A gripping thriller that will keep you on edge",
            "thumbnail": "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400",
            "videoUrl": "https://example.com/video5.mp4",
            "duration": 200,
            "category": "Thriller",
            "views": 87000,
            "uploadDate": datetime.now(timezone.utc).isoformat(),
            "cast": ["David Brown", "Rachel Green"],
            "rating": 4.3
        }
    ]
    await db.dramas.insert_many(dramas_data)
    
    return {"message": "Database seeded successfully"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()