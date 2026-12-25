GuardLab • Cybersecurity Academy
មេរៀន ៤៨ ជំពូក ៨ សំណួរ ៤៨

របៀបបើកនៅ Windows
១. ចុច Extract All ដើម្បីពន្លា ZIP។ បើកថត GuardLab ដែលមាន start.py។
២. បើមាន Python 3.10 ឡើងទៅ សូមបើក Terminal ក្នុងថតនេះ ហើយវាយ
   py start.py
   បើប្រើពាក្យបញ្ជា python សូមវាយ python start.py ។
៣. Browser បើកដោយស្វ័យប្រវត្តិ។ បើមិនបើក សូមចុចតំណ 127.0.0.1 ដែល Terminal បង្ហាញ។
៤. កុំបិទ Terminal ក្នុងពេលរៀន។ ចុច Ctrl+C ដើម្បីបញ្ឈប់។

ជម្រើស Laragon ដោយមិនប្រើ Python លើ Windows
ចម្លងថត dist ទៅ C:\laragon\www\guardlab រួចចុច Start All ហើយបើក http://localhost/guardlab/
សូមបើកតាម HTTP ព្រោះការចុច index.html ផ្ទាល់អាចធ្វើឱ្យ Live Lab មិនដំណើរការ។
គេហទំព័រមាន Pyodide និងពុម្ពអក្សរក្នុងថតរួច។ តំណឯកសារអានបន្ថែមត្រូវការ Internet។

រៀនពីលើចុះក្រោម។ អានឧទាហរណ៍ ទាយលទ្ធផល កែតម្លៃក្នុង Live Lab ហើយចុច Run Code។
ការវាយតម្លៃប្រៀបធៀបលទ្ធផលជាអត្ថបទ។ សូមពិនិត្យតក្កវិជ្ជាកូដដោយខ្លួនឯងផង។
ពិន្ទុ កូដសាកល្បង និងរបាយការណ៍រក្សាទុកក្នុង Browser សម្រាប់អាសយដ្ឋាននីមួយៗ។ ប្រើតែទិន្នន័យប្រឌិត។
គម្រោង Scanner ប្រើច្បាប់គំរូមួយ និងការចាត់ក្រុមអត្ថបទតូចមួយ។ វាមិនត្រួតពិនិត្យម៉ាស៊ីនពិតឡើយ។

កែគម្រោងក្នុង VS Code
dist/index.html ជារចនាសម្ព័ន្ធ។ dist/style.css សម្រាប់រូបរាង និង 3D។
dist/app.js គ្រប់គ្រងទំព័រ ការរក្សាទុក ករណីសិក្សា និង Quiz។
dist/course.js រក្សា lessons, questions និង steps តាមលំដាប់ដូចគ្នា ចាប់ពីលេខសន្ទស្សន៍ 0។
ក្នុង lessons មាន icon, title, English title, minutes, color, introduction, explanation, exercise, diagram labels, diagram values និង Python code។
ក្នុង steps មាន hint, explanation, example output, solution និង target output។
dist/worker.js ដំណើរការ Python តាម Pyodide 0.27.7។
examples និង solutions ជាច្បាប់ចម្លងសម្រាប់ហាត់ដាច់ដោយឡែក។ កែ course.js បើចង់ប្ដូរកូដក្នុងគេហទំព័រ។
សាកឧទាហរណ៍ដំបូងក្នុង Terminal ដោយវាយ py examples/01.py ។

01  រក្សាការសម្ងាត់ • Confidentiality
02  ពិនិត្យភាពត្រឹមត្រូវនៃទិន្នន័យ • Integrity
03  វាស់ពេលដែលសេវាដំណើរការ • Availability
04  សម្គាល់សារគួរឱ្យសង្ស័យ • Phishing
05  ផ្ទៀងផ្ទាត់អត្តសញ្ញាណពីរជំហាន • MFA
06  សាកល្បងស្ដារឯកសារ • Backup & restore
07  ស្គាល់អាសយដ្ឋាន IP • IP address
08  យល់ពីព្រំដែនបណ្ដាញ • Subnet & CIDR
09  តួនាទីរបស់ DNS • DNS records
10  បែងចែក Port និង Protocol • Ports & protocols
11  ផ្ទៀងផ្ទាត់វិញ្ញាបនបត្រ • TLS trust
12  កំណត់ទំនាក់ទំនងរវាងតំបន់ • Segmentation
13  ពិនិត្យសិទ្ធិ Windows • Local administrators
14  គ្រប់គ្រងការធ្វើបច្ចុប្បន្នភាព • Patch management
15  អានសិទ្ធិឯកសារ Linux • Linux permissions
16  ចាក់សោអេក្រង់ • Session lock
17  ពិនិត្យស្ថានភាពឧបករណ៍ • Endpoint health
18  រកការផ្លាស់ប្ដូរការកំណត់ • Configuration drift
19  អានលទ្ធផល HTTP • HTTP status
20  បែងចែកការចូល និងសិទ្ធិ • Authorization
21  ការពារឯកសារផ្ទាល់ខ្លួន • Object ownership
22  ពិនិត្យទិន្នន័យបញ្ចូល • Input validation
23  រក្សាទិន្នន័យដាច់ពី SQL • SQL parameters
24  កាត់បន្ថយទិន្នន័យក្នុង API • Data minimization
25  រៀបចំអត្ថបទដោយ Python • String cleanup
26  ស្គាល់ Software Inventory • Inventory
27  អានបញ្ជីដោយរង្វិលជុំ • Loops & counters
28  អានទិន្នន័យ JSON • JSON parsing
29  បង្កើត Function សម្រាប់ប្រើឡើងវិញ • Functions
30  ប្រៀបធៀប Version ជាមួយ Python • Version matching
31  ស្វែងយល់ពី CVE និង CVSS • Advisories
32  សាកល្បងតម្លៃនៅព្រំដែន • Boundary tests
33  បង្កើត Scanner ដំបូង • Python scanner
34  កំណត់អាទិភាពជួសជុល • Risk triage
35  បន្ថែម AI សម្រាប់ចាត់ក្រុម • Machine learning
36  រាយការណ៍ និងផ្ទៀងផ្ទាត់ឡើងវិញ • Final project
37  ដកព័ត៌មានឯកជនពីកំណត់ហេតុ • Log privacy
38  ប្រៀបធៀបម៉ោងព្រឹត្តិការណ៍ • UTC timeline
39  រាប់ព្រឹត្តិការណ៍តាមប្រភេទ • Event aggregation
40  វាស់ភាពខុសពីសកម្មភាពធម្មតា • Baseline analysis
41  វាស់ភាពជាក់លាក់នៃការព្រមាន • Precision
42  វាស់ចំនួនបញ្ហាដែលរកឃើញ • Recall
43  ពិនិត្យសិទ្ធិ Cloud តាមតួនាទី • Cloud IAM review
44  វិភាគលំហូរទិន្នន័យ • Threat modeling
45  ពិនិត្យភស្តុតាងមុនចេញកំណែ • Release assurance
46  រៀបចំការឆ្លើយតបនឹងឧបទ្ទវហេតុ • Incident response
47  កំណត់គោលដៅស្ដារសេវា • RTO & RPO
48  គម្រោងបញ្ចប់ ស្ដារសេវាហាង • Capstone review