# ប្រៀបធៀបម៉ោងព្រឹត្តិការណ៍
# ប្ដូរ T03:00 ទៅ T04:00 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

from datetime import datetime
a = datetime.fromisoformat("2025-01-01T10:00:00+07:00")
b = datetime.fromisoformat("2025-01-01T03:00:00+00:00")
print(a == b)
