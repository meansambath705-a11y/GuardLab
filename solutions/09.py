# តួនាទីរបស់ DNS
# ប្ដូរ host = "lab.test" ទៅ host = "mail.test" រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

records = {"lab.test": "192.0.2.8"}
host = "mail.test"
print(records.get(host, "Unknown"))
