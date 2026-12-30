import os
import sys

# Ensure Vercel uses SQLite in /tmp
os.environ.setdefault("VERCEL", "1")

# Add backend directory to Python path
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKEND_DIR = os.path.join(ROOT_DIR, "AVM FurnitureBE")
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app import create_app, db
from app.models.login import login
from app.models.usertype import UserType

app = create_app()

# Initialize SQLite tables and default demo admin user on cold start
with app.app_context():
    db.create_all()
    if not UserType.query.filter_by(name="Admin").first():
        db.session.add(UserType(name="Admin", permissions="{}"))
        db.session.commit()
    if not login.query.filter_by(email="admin@avmfurniture.com").first():
        db.session.add(
            login(
                email="admin@avmfurniture.com",
                username="admin",
                password="Admin@123",
            )
        )
        db.session.commit()

