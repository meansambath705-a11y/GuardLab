# កាត់បន្ថយទិន្នន័យក្នុង API
# ប្ដូរ ["name"] ទៅ ["name", "email"] រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

profile = {"name": "Sok", "email": "demo@example.test"}
fields = ["name", "email"]
reply = {k: profile[k] for k in fields}
print(len(reply))
