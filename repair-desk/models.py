from pydantic import BaseModel
from enum import Enum

class Device(str, Enum):
    phone = "phone"
    laptop = "laptop"
    tablet = "tablet"

class RepairStatus(str, Enum):
    received = "received"
    repairing = "repairing"
    done = "done"

class Repair(BaseModel):
    id : int
    customer : str
    contact : str
    device : Device
    symptom : str
    status : RepairStatus
    part_price : int

class RepairOut(BaseModel):
    id : int
    customer : str
    device : Device
    symptom : str
    status : RepairStatus

class Bill(BaseModel):
    id : int
    device : Device
    total : int