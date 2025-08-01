from app.database import Base, engine
from app.models import workflow  # Make sure this imports Workflow

print("Creating tables...")
Base.metadata.create_all(bind=engine)
print("Done.")
