# បែងចែក Port និង Protocol
# ប្ដូរ port = 443 ទៅ port = 80 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

services = {80: "HTTP", 443: "HTTPS"}
port = 443
print(services.get(port, "Other"))
