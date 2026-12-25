# ស្គាល់អាសយដ្ឋាន IP
# ប្ដូរ 192.0.2.5 ទៅ 2001:db8::5 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

from ipaddress import ip_address
addr = ip_address("2001:db8::5")
print(addr.version)
