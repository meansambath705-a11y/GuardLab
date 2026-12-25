# ប្រៀបធៀប Version ជាមួយ Python
# សាកល្បង 2.9.0 បន្ទាប់មក 2.32.0។ តម្លៃស្មើនឹងព្រំដែនមិនស្ថិតក្នុងលក្ខខណ្ឌ < ទេ។

def version(s):
    return tuple(int(x) for x in s.split("."))

v = "2.32.0"
print("Text:", v < "2.32.0")
print("Numbers:", version(v) < version("2.32.0"))
