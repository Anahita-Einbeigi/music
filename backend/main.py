# -------------------------mina api som jag skapade för music, böcker och poddar-----------------------
# @app.get("/music")
# def get_music():
#     return [
#         {"name": "Drake", "image": "https://i.scdn.co/image/ab6761610000e5eb4293385d324db8558179afd9"},
#         {"name": "The Weeknd", "image": "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb"},
#         {"name": "Travis Scott", "image": "https://i.scdn.co/image/ab6761610000e5eb1c8c1a2e9d3f4042afe7f184"}
#     ]

# @app.get("/podcasts")
# def get_podcasts():
#     return [
#         {"title": "Tech Talk", "image": "https://picsum.photos/200"},
#         {"title": "Daily News", "image": "https://picsum.photos/201"},
#     ]

# @app.get("/books")
# def get_books():
#     return [
#         {"title": "Atomic Habits", "image": "https://picsum.photos/202"},
#         {"title": "Deep Work", "image": "https://picsum.photos/203"},
#     ]

# ----------------------ljudböcker----------

print("Starting FastAPI app from:", __file__)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

origins = [
    "http://localhost:5177",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    # allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/books")
def get_books():

    url = "https://librivox.org/api/feed/audiobooks/?format=json&limit=10"

    response = requests.get(url)
    data = response.json()

    books = []

    for book in data["books"][:10]:
        if book.get("sections"):
            audio_url = book["sections"][0]["url"]  
        else:
            audio_url = None

        books.append({
            "title": book["title"],
            "image": book.get("url_cover_art"),
            "audio": audio_url
        })

    return books

# ------------music-----------
@app.get("/music")
def get_music():

    url = "https://api.deezer.com/chart/0/tracks"

    response = requests.get(url)
    data = response.json()

    tracks = []

    for track in data["data"][:10]:

        tracks.append({
            "title": track["title"],
            "artist": track["artist"]["name"],
            "image": track["album"]["cover_big"],
            "preview": track["preview"]
        })

    return tracks
# ----------------------poddar------------
@app.get("/podcasts")
def get_podcasts():

    url = "https://itunes.apple.com/search?term=podcast&media=podcast"

    response = requests.get(url)
    data = response.json()

    podcasts = []

    for p in data["results"][:10]:

        podcasts.append({
            "title": p["collectionName"],
            "image": p["artworkUrl600"],
            "preview": p.get("previewUrl")
        })

    return podcasts
# ----------------topplistor--------
@app.get("/toplists")
def get_toplists():

    url = "https://api.deezer.com/chart/0/tracks"

    response = requests.get(url)
    data = response.json()

    tracks = []

    for track in data["data"][:8]:

        tracks.append({
            "title": track["title"],
            "artist": track["artist"]["name"],
            "image": track["album"]["cover_big"],
            "preview": track["preview"]
        })

    return tracks

# app.include_router(auth_router)
# app.include_router(auth_router, prefix="/auth", tags=["Auth"])
