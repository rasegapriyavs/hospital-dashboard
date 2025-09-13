import  random, time
import requests
from datetime import datetime

API_URL = "http://127.0.0.1:8000/ingest/event"

wards = ["Ward-A", "Ward-B", "Ward-C"]

while True:
    for ward in wards:
        beds_total = 20
        beds_occupied = random.randint(5, 18)
        oxygen_remaining = random.uniform(200, 500)
        staff_on_shift = random.randint(3, 8)
        incoming_ambulances = random.randint(0, 3)

        payload = {
            "ward": ward,
            "timestamp": time.time(),
            "oxygen_remaining_l": round(oxygen_remaining, 2),
            "beds_total": beds_total,
            "beds_occupied": beds_occupied,
            "staff_on_shift": staff_on_shift,
            "incoming_ambulances": incoming_ambulances
        }

        try:
            res = requests.post(API_URL, json=payload)
            print(f"[{datetime.now().strftime('%H:%M:%S')}] Sent data for {ward} - Status: {res.status_code}")
        except Exception as e:
            print(f"Error sending data: {e}")

    time.sleep(5)
