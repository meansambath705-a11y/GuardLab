# បង្កើត Scanner ដំបូង
# បន្ថែម ("requests", "2.32.1") ទៅក្នុងបញ្ជី។ ព្យាករលទ្ធផលសិន រួចចុច Run។

apps = [("requests", "2.31.0"), ("demo", "1.0.0"), ("requests", "2.32.1")]
for name, v in apps:
    if name != "requests":
        status = "Unknown"
    else:
        parts = v.split(".")
        if len(parts) != 3 or not all(x.isdecimal() for x in parts):
            status = "Review"
        elif tuple(map(int, parts)) < (2, 32, 0):
            status = "Match: CVE-2024-35195"
        else:
            status = "No match for this CVE"
    print(name, v, status)
