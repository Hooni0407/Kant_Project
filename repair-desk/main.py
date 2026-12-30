from fastapi import FastAPI
from repairs import router as repairs_router

app = FastAPI()

app.include_router(repairs_router)

@app.get("/")
def root():
    return {"message": "수리점 API예요."}