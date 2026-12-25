# កំណត់ទំនាក់ទំនងរវាងតំបន់
# ប្ដូរ flow = ("Guest", "Files") ទៅ flow = ("Guest", "Web") រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

allowed = {("Staff", "Files"), ("Guest", "Web")}
flow = ("Guest", "Files")
print("Allow" if flow in allowed else "Deny")
