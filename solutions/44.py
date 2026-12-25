# វិភាគលំហូរទិន្នន័យ
# ប្ដូរ "DB": "app" ទៅ "DB": "private" រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

zones = {"UI": "public", "API": "app", "DB": "private"}
edges = [("UI","API"), ("API","DB")]
crossings = [(a,b) for a,b in edges if zones[a] != zones[b]]
print(len(crossings))
