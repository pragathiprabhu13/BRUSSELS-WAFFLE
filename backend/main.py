from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

app = FastAPI()

# ✅ Allow frontend (React) to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Root route (so no 404 at /)
@app.get("/")
def root():
    return {"message": "Brussels Waffle API is running 🚀"}

# ✅ Waffles API route
@app.get("/waffles")
def get_waffles():
    return [
        {
            "id": 1,
            "name": "Classic Waffle",
            "price": 149,
            "image": "http://127.0.0.1:8000/images/classic.png"
        },
        {
            "id": 2,
            "name": "Ferrero Waffle",
            "price": 229,
            "image": "http://127.0.0.1:8000/images/ferrero.png"
        },
        {
            "id": 3,
            "name": "Oreo Waffle",
            "price": 199,
            "image": "http://127.0.0.1:8000/images/oreo.png"
        },
        {
            "id": 4,
            "name": "Truffle Waffle",
            "price": 219,
            "image": "http://127.0.0.1:8000/images/truffle.png"
        }
    ]

# ✅ Serve images folder
app.mount("/images", StaticFiles(directory="images"), name="images")