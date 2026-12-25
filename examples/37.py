# ដកព័ត៌មានឯកជនពីកំណត់ហេតុ
# ប្ដូរ "email" in log ទៅ "time" in log រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

event = {"time": "09:00", "action": "login", "email": "demo"}
keep = ["time", "action"]
log = {k: event[k] for k in keep}
print("email" in log)
