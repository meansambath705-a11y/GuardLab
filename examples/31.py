# ស្វែងយល់ពី CVE និង CVSS
# ប្ដូរ source ទៅ npm។ ហេតុអ្វីយើងត្រូវទុកលទ្ធផលជា Unknown?

source = "PyPI"
name = "requests"
if (source, name) == ("PyPI", "requests"):
    print("CVE-2024-35195: < 2.32.0")
else:
    print("Unknown")
