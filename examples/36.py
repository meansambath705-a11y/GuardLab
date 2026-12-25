# រាយការណ៍ និងផ្ទៀងផ្ទាត់ឡើងវិញ
# បើក Live Lab។ ផ្លាស់ប្ដូរកំណែពី 2.31.0 ទៅ 2.32.0 ហើយរក្សាសារដដែល។ តើលទ្ធផលណាផ្លាស់ប្ដូរ? ទាញយក Code ដើម្បីហាត់បន្ត។

apps = [("requests", "2.31.0"), ("requests", "2.32.0"), ("demo", "1.0.0")]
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
    print("PyPI", name, v, status)

# Advisory routing suggestion only
examples = {"Network": "tls certificate verification",
            "Account": "user login password"}
message = "tls certificate error"
words = set(message.lower().split())
scores = {}
for label, text in examples.items():
    sample = set(text.split())
    scores[label] = len(words & sample) / len(words | sample)
print(scores)
best = max(scores.values())
winners = [k for k in scores if scores[k] == best]
print(winners[0] if best and len(winners)==1 else "Review")
