# យល់ពីព្រំដែនបណ្ដាញ
# ប្ដូរ 192.0.2.25 ទៅ 198.51.100.25 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

from ipaddress import ip_address, ip_network
net = ip_network("192.0.2.0/24")
addr = ip_address("198.51.100.25")
print(addr in net)
