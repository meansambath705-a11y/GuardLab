# រកការផ្លាស់ប្ដូរការកំណត់
# ប្ដូរ 15 ទៅ 5 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

base = {"lock": 5, "log": True}
now = {"lock": 15, "log": True}
changed = [k for k in base if now.get(k) != base[k]]
print(len(changed))
