import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "data.txt")

def get_data():
    with open(DATA_FILE, "r") as file:
        data = file.read()
        return data.split()
