# រៀបចំការឆ្លើយតបនឹងឧបទ្ទវហេតុ
# ប្ដូរ "owner": "" ទៅ "owner": "IT" រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

case = {"time": "10:15", "systems": ["PC1"], "owner": "IT"}
required = ["time", "systems", "owner"]
missing = [k for k in required if not case.get(k)]
print(len(missing))
