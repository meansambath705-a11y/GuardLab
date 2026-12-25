# ពិនិត្យសិទ្ធិ Cloud តាមតួនាទី
# ប្ដូរ "read", "delete" ទៅ "read" រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

reader = {"read"}
extra = {"read", "delete"}
required = {"read"}
effective = reader.union(extra)
print(len(effective - required))
