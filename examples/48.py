# គម្រោងបញ្ចប់ ស្ដារសេវាហាង
# ប្ដូរ "gap": 20, "open": 1 ទៅ "gap": 10, "open": 0 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

data = {"minutes": 45, "gap": 20, "open": 1}
checks = {
    "RTO": data["minutes"] <= 60,
    "RPO": data["gap"] <= 15,
    "Review": data["open"] == 0
}
pending = [k for k,v in checks.items() if not v]
print(len(pending))
