# 확인표 10줄을 차례로 열어 보는 파일이에요. 고치지 않아요.
# 서버를 켜지 않아도 돼요. 실행: uv run check.py
import os
import re
import sys
import traceback
from pathlib import Path

HERE = Path(__file__).resolve().parent
DOT = "점(.)으로 시작하지 말고 from models.repair처럼 폴더 이름부터 적어요."
MOVE = {"models.py": "models/repair.py", "repairs.py": "routers/repairs.py"}


def my_files():
    """check.py 아래 폴더에 있는 내 파이썬 파일. .venv처럼 직접 만들지 않은 폴더는 빼요."""
    if not (HERE / "pyproject.toml").exists():
        return []  # 프로젝트 폴더가 아니면 뒤지지 않아요
    result = []
    for folder, inside, names in os.walk(HERE):
        inside[:] = [d for d in inside if d[0] not in "._" and d not in ("venv", "node_modules", "tests")]
        if Path(folder) != HERE:
            result += [(Path(folder) / name).relative_to(HERE) for name in names if name.endswith(".py")]
    return sorted(result)


def stop_without_main():
    """main.py가 옆에 없을 때 무엇을 옮길지 알려 줘요."""
    below = [path for path in my_files() if path.name == "main.py"]
    print("main.py가 check.py 옆에 없어서 검사하지 못했어요.")
    print(f"      check.py가 있는 폴더: {HERE}")
    if below:
        print(f"      찾은 main.py: {below[0].as_posix()}")
        print(f"      할 일: {below[0].parent.as_posix()} 폴더 안의 것을 모두 check.py 옆으로 옮겨요.")
    elif (HERE.parent / "main.py").exists():
        print(f"      찾은 main.py: {HERE.parent / 'main.py'}")
        print("      할 일: check.py를 main.py 옆으로 옮겨요.")
    elif (HERE / "repair-desk" / "main.py").exists():
        print("      찾은 main.py: repair-desk/main.py")
        print("      할 일: check.py를 repair-desk 폴더로 옮겨요.")
    else:
        print("      할 일: check.py를 repair-desk 폴더에 넣고, main.py 이름이 맞는지 봐요.")
    sys.exit(1)


def warn_files(made):
    """폴더로 나누지 않았으면 알려 주기만 해요. 점수는 바뀌지 않아요."""
    beside = sorted(p.name for p in HERE.glob("*.py") if not re.match(r"main\.|check\.|test_|conftest", p.name))
    if beside:
        where = f"{', '.join(beside)}가 main.py 옆에 있어요."
        moves = [f"{name}는 {MOVE[name]}로" for name in beside if name in MOVE]
        todo = ", ".join(moves) or "모델은 models 폴더로, router는 routers 폴더로"
    elif made and all(path.name == "__init__.py" for path in my_files()):
        where, todo = "모두 main.py에 있어요.", "모델은 models/repair.py로, 접수 주소는 routers/repairs.py로"
    else:
        return
    print(f"알림: {where} 점수는 그대로지만, 이 과제는 폴더로 나눠요.")
    print(f"      할 일: {todo} 옮기고 import를 고쳐요.")
    print()


def place(error):
    """오류가 난 내 파일과 줄 번호를 찾아요."""
    if isinstance(error, SyntaxError) and error.filename:
        spots = [(error.filename, error.lineno)]
    else:
        spots = [(frame.filename, frame.lineno) for frame in reversed(traceback.extract_tb(error.__traceback__))]
    for name, line in spots:
        path = Path(name)
        if path.is_relative_to(HERE) and path.name != "check.py" and ".venv" not in path.parts:
            return f"{path.relative_to(HERE).as_posix()} {line}번째 줄"
    return ""


def advice(error):
    """import가 틀렸을 때 할 일을 한 줄로 알려 줘요."""
    if not isinstance(error, ImportError):
        return ""
    if "relative import" in str(error):
        return DOT
    if "circular import" in str(error):
        return "두 파일이 서로 import하고 있어요. 한쪽 import를 지워요."
    name = re.search(r"import name '(\w+)'", str(error))
    module, wanted = error.name or "", name[1] if name else ""
    top, _, rest = module.partition(".")
    if top in ("fastapi", "pydantic"):
        return "1단계의 uv add를 했는지 보고, uv run check.py로 돌려요."
    if module == "main" and place(error):
        return "main.py를 import하지 않아요. 그 줄을 지워요."
    if module == "main":
        moved = [path.as_posix() for path in my_files() if path.name == "main.py"]
        more = f" {moved[0]}에 만들었다면 그 폴더 안의 것을 check.py 옆으로 옮겨요." if moved else ""
        return "main.py에 FastAPI 앱이 app이라는 이름으로 있는지 봐요." + more

    file, folder = HERE / f"{top}.py", HERE / top
    if file.exists() and folder.is_dir():
        return f"{top}.py와 {top} 폴더가 둘 다 있어요. 내용을 폴더 안의 파일로 옮기고 {top}.py는 지워요."
    if file.exists():
        if rest:
            return f"{top}.py를 {top} 폴더 안의 {rest}.py로 옮겨요."
        return f"{top}.py에 {wanted}가 있는지, 철자가 같은지 봐요."
    if folder.is_dir():
        inside = sorted(path.stem for path in folder.glob("*.py") if path.stem != "__init__")
        if rest in inside:
            return f"{top}/{rest}.py에 {wanted}가 있는지, 철자가 같은지 봐요."
        if rest and (HERE / rest.split(".")[0]).is_dir():
            return DOT
        for stem in inside:
            text = (folder / f"{stem}.py").read_text("utf-8", errors="replace")
            if wanted and re.search(rf"^(class |def )?{wanted}\b", text, re.M):
                return f"파일 이름까지 적어요. from {top}.{stem} import {wanted}"
        if rest and not inside and (folder / "__init__.py").exists() and (folder / "__init__.py").stat().st_size:
            return f"{top}/__init__.py에 적은 코드를 {top}/{rest}.py로 옮기고, __init__.py는 비워 둬요."
        names = ", ".join(f"{stem}.py" for stem in inside) or "없어요"
        return f"{top} 폴더의 파일 이름과 import에 적은 이름이 같은지 봐요. 지금 있는 파일: {names}"
    moved = [path for path in my_files() if path.stem == top]
    if moved:
        return f"파일이 {moved[0].as_posix()}에 있어요. from {'.'.join(moved[0].parent.parts)} import {top}로 적어요."
    inner = [path.parent for path in my_files() if path.parent.name == top]
    if inner:
        return f"{inner[0].as_posix()} 폴더를 main.py 옆으로 옮겨요."
    if rest:
        return f"main.py 옆에 {top} 폴더를 만들고, 그 안에 {rest}.py를 둬요."
    return f"main.py 옆에 {top}라는 폴더나 파일이 있는지, 이름이 맞는지 봐요."


if not (HERE / "main.py").exists():
    stop_without_main()

try:
    from fastapi.testclient import TestClient

    from main import app
except Exception as error:
    print("main.py를 불러오지 못했어요. 아래 오류부터 고쳐요.")
    print(f"{type(error).__name__}: {error}")
    if place(error):
        print(f"      볼 곳: {place(error)}")
    if advice(error):
        print(f"      할 일: {advice(error)}")
    sys.exit(1)

client = TestClient(app, raise_server_exceptions=False)
warn_files(made=client.get("/repairs").status_code != 404)

SECOND = {
    "id": 2,
    "customer": "이바다",
    "device": "laptop",
    "symptom": "전원이 안 켜져요",
    "status": "repairing",
}

passed = 0


def get(path):
    res = client.get(path)
    try:
        return res.status_code, res.json()
    except ValueError:
        return res.status_code, res.text


def report(number, title, expected, actual):
    global passed
    if expected == actual:
        passed += 1
        print(f"{number:>2}. 통과  {title}")
        return
    print(f"{number:>2}. 실패  {title}")
    print(f"      나와야 하는 값: {expected}")
    print(f"      실제로 나온 값: {actual}")


def ids(data):
    try:
        return [one["id"] for one in data]
    except (KeyError, TypeError):
        return data


def names(data):
    """목록에 나온 칸 이름을 모두 모아요."""
    try:
        return sorted({name for one in data for name in one.keys()})
    except (AttributeError, TypeError):
        return data


def error_type(data):
    """422 본문에서 type만 꺼내요."""
    try:
        return data["detail"][0]["type"]
    except (KeyError, IndexError, TypeError):
        return data


code, data = get("/repairs")
report(1, "GET /repairs", (200, [1, 2, 3, 4, 5]), (code, ids(data)))
report(2, "GET /repairs (보여 줄 칸만 있는지)", (200, sorted(SECOND)), (code, names(data)))

report(3, "GET /repairs/2", (200, SECOND), get("/repairs/2"))

report(4, "GET /repairs/99", (404, {"detail": "99번 접수가 없어요"}), get("/repairs/99"))

code, data = get("/repairs/status/done")
report(5, "GET /repairs/status/done", (200, [1, 4]), (code, ids(data)))

code, data = get("/repairs/status/broken")
report(6, "GET /repairs/status/broken", (422, "enum"), (code, error_type(data)))

report(
    7,
    "GET /repairs/1/bill",
    (200, {"id": 1, "device": "phone", "total": 100000}),
    get("/repairs/1/bill"),
)

report(
    8,
    "GET /repairs/4/bill",
    (200, {"id": 4, "device": "laptop", "total": 75000}),
    get("/repairs/4/bill"),
)

report(
    9,
    "GET /repairs/2/bill (아직 수리 중)",
    (400, {"detail": "아직 수리가 끝나지 않았어요"}),
    get("/repairs/2/bill"),
)

report(
    10,
    "GET /repairs/99/bill",
    (404, {"detail": "99번 접수가 없어요"}),
    get("/repairs/99/bill"),
)

print()
print(f"10개 중 {passed}개 통과")



def challenge(number, cases):
    """도전은 하나라도 다르면 아직이에요. 만들기 시작한 뒤에는 다른 곳을 보여 줘요."""
    for path, expected in cases:
        code, data = get(path)
        actual = (code, error_type(data) if code == 422 else data)
        if actual != expected:
            print(f"도전 {number}: 아직")
            if path == cases[0][0] and code in (404, 422):
                return  # 아직 만들지 않은 주소
            print(f"      GET {path}")
            print(f"      나와야 하는 값: {expected}")
            print(f"      실제로 나온 값: {actual}")
            return
    print(f"도전 {number}: 통과")


challenge(1, [("/repairs/summary", (200, {"received": 2, "repairing": 1, "done": 2}))])

BILLS = "/repairs/device/{}/bills"
challenge(
    2,
    [
        (BILLS.format("phone"), (200, [{"id": 1, "device": "phone", "total": 100000}])),
        (BILLS.format("laptop"), (200, [{"id": 4, "device": "laptop", "total": 75000}])),
        (BILLS.format("tablet"), (404, {"detail": "끝난 tablet 수리가 없어요"})),
        (BILLS.format("watch"), (422, "enum")),
    ],
)
