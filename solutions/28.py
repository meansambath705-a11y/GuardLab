# អានទិន្នន័យ JSON
# ប្ដូរ 1.4 ទៅ 2.0 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

import json
raw = '{"version": "2.0"}'
data = json.loads(raw)
print(data.get("version", "Unknown"))
