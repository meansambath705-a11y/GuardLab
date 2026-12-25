# បន្ថែម AI សម្រាប់ចាត់ក្រុម
# ប្ដូរ message ទៅ "disk full" ហើយពិនិត្យពិន្ទុក្រុមទាំងពីរ។ បន្ទាប់មកសាក "login error"។

examples = {"Network": "tls certificate verification",
            "Account": "user login password"}
message = "disk full"
words = set(message.lower().split())
scores = {}
for label, text in examples.items():
    sample = set(text.split())
    scores[label] = len(words & sample) / len(words | sample)
print(scores)
best = max(scores.values())
winners = [k for k in scores if scores[k] == best]
print(winners[0] if best and len(winners)==1 else "Review")
