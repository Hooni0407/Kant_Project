from fastapi import APIRouter, HTTPException
from models import Device, RepairStatus, Repair, RepairOut, Bill

router = APIRouter(prefix="/repairs", tags=["수리"])

repairs = [
    Repair(
        id=1,
        customer="김하늘",
        contact="010-0000-0001",
        device=Device.phone,
        symptom="화면이 깨졌어요",
        status=RepairStatus.done,
        part_price=80000,
    ),
    Repair(
        id=2,
        customer="이바다",
        contact="010-0000-0002",
        device=Device.laptop,
        symptom="전원이 안 켜져요",
        status=RepairStatus.repairing,
        part_price=120000,
    ),
    Repair(
        id=3,
        customer="박나무",
        contact="010-0000-0003",
        device=Device.tablet,
        symptom="충전이 안 돼요",
        status=RepairStatus.received,
        part_price=0,
    ),
    Repair(
        id=4,
        customer="최구름",
        contact="010-0000-0004",
        device=Device.laptop,
        symptom="키보드가 안 눌려요",
        status=RepairStatus.done,
        part_price=45000,
    ),
    Repair(
        id=5,
        customer="정별",
        contact="010-0000-0005",
        device=Device.phone,
        symptom="배터리가 빨리 닳아요",
        status=RepairStatus.received,
        part_price=0,
    ),
]

labor_costs = {
    Device.phone: 20000,
    Device.laptop: 30000,
    Device.tablet: 25000,
}

@router.get("")
def get_repairs() -> list[RepairOut]:
        return repairs

@router.get("/{repair_id}")
def get_repair(repair_id: int) -> RepairOut:
    for repair in repairs:
        if repair.id == repair_id:
            return repair

    raise HTTPException(status_code=404, detail=f"{repair_id}번 접수가 없어요")

@router.get("/status/{status}")
def get_repair_by_status(status: RepairStatus) -> list[RepairOut]:
    result = []
    for repair in repairs:
        if repair.status == status:
            result.append(repair)
    return result

@router.get("/{repair_id}/bill")
def get_bill(repair_id: int) -> Bill:
    for repair in repairs:
        if repair.id == repair_id:
            if repair.status != RepairStatus.done:
                raise HTTPException(status_code=400, detail="아직 수리가 끝나지 않았어요")
            total = repair.part_price + labor_costs[repair.device]
            return Bill(id=repair.id, device=repair.device, total=total)
    raise HTTPException(status_code=404, detail=f"{repair_id}번 접수가 없어요")