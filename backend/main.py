# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow CORS so React frontend can fetch data
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sample KPI endpoint
@app.get("/kpis")
def get_kpis():
    return {
        "total_beds": 100,
        "occupancy_pct": 75,
        "staff_on_shift": 20,
        "wards": [
            {"ward": "A", "beds_total": 20, "beds_occupied": 15, "beds_available": 5},
            {"ward": "B", "beds_total": 30, "beds_occupied": 20, "beds_available": 10},
            {"ward": "C", "beds_total": 50, "beds_occupied": 40, "beds_available": 10},
        ],
        "forecast": [
            {"hour": "10:00", "predicted_occupancy": 78},
            {"hour": "11:00", "predicted_occupancy": 80},
            {"hour": "12:00", "predicted_occupancy": 82},
        ]
    }

# Root endpoint (optional)
@app.get("/")
def root():
    return {"message": "Hospital Dashboard API running"}
