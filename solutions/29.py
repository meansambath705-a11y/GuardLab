# បង្កើត Function សម្រាប់ប្រើឡើងវិញ
# ប្ដូរ 1.2 ទៅ 1.2.0 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

def valid(v):
    parts = v.split(".")
    return len(parts) == 3 and all(p.isdecimal() for p in parts)
print(valid("1.2.0"))
