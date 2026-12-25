# ពិនិត្យភស្តុតាងមុនចេញកំណែ
# ប្ដូរ v6 ទៅ v7 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

build = "v7"
evidence = {"tests": "v7", "approval": "v6"}
required = ["tests", "approval"]
ready = all(evidence.get(k) == build for k in required)
print("Ready" if ready else "Hold")
