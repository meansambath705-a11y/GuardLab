# កំណត់គោលដៅស្ដារសេវា
# ប្ដូរ gap_minutes = 20 ទៅ gap_minutes = 10 រួចចុច Run Code។ មុនចុច សាកទាយលទ្ធផលសិន។

recovery_minutes = 45
gap_minutes = 10
rto_ok = recovery_minutes <= 60
rpo_ok = gap_minutes <= 15
print(sum([rto_ok, rpo_ok]))
