'use strict';
function D(id){return document.getElementById(id);}
function showAlert(id,cls,txt){var el=D(id);if(!el)return;el.textContent=txt;el.className='alert '+cls+' show';}
function hideAlert(id){var el=D(id);if(!el)return;el.className='alert';}
function showFE(id,txt){var el=D(id);if(!el)return;el.textContent=txt;el.classList.add('show');}
function hideFE(id){var el=D(id);if(!el)return;el.classList.remove('show');}
function toast(txt){var t=D('toast');t.textContent=txt;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2600);}
function isEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
function isPhone(v){return /^\d{10}$/.test(v);}
function getProd(id){for(var i=0;i<PRODS.length;i++){if(PRODS[i].id===id)return PRODS[i];}return null;}
function toggleEye(iid,btn){var inp=D(iid);if(!inp)return;inp.type=(inp.type==='password'?'text':'password');btn.textContent=(inp.type==='password'?'👁️':'🙈');}
function getDeliveryDate(){var d=new Date();d.setDate(d.getDate()+2);return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});}
 
var S={users:[],cu:null,cart:[],wl:[],grvs:[],prvs:{},selPmt:'upi',cat:'All',srch:'',pdId:0,pdStar:0,gStar:0,orders:[]};
 
var CATS=['All','Fever & Pain','Diabetes','Antibiotics','Heart & BP','Acidity','Vitamins','Cough & Cold','Skin Care','Hair Care','Thyroid','Neurological','Antifungal','Bone & Joint','Psychiatric','Respiratory','Hormones','Syrups & Tonics','Medical Accessories','Ointments','Injections','Eye & Ear'];
var BR={cipla:'Cipla',sun:'Sun Pharma',dr:"Dr. Reddy's",mankind:'Mankind',abbott:'Abbott',pfizer:'Pfizer',gsk:'GSK',sanofi:'Sanofi',novartis:'Novartis',torrent:'Torrent',alkem:'Alkem',ipca:'IPCA',cadila:'Cadila',micro:'Micro Labs',glenmark:'Glenmark',jbchem:'JB Chem',merck:'Merck',roche:'Roche',bayer:'Bayer',wockhardt:'Wockhardt',lupin:'Lupin',himalaya:'Himalaya',dabur:'Dabur',emami:'Emami',johnson:'Johnson & Johnson','3m':'3M',bd:'BD Medical',romsons:'Romsons',baxter:'Baxter',piramal:'Piramal',reckitt:'Reckitt',leo:'Leo Pharma',gcpl:'GCPL',boots:'Boots',omron:'Omron',accu:'Accu-Chek',caretaker:'CareTaker',alcon:'Alcon',napp:'Napp',janssen:'Janssen',warren:'Warren'};
 
var RAW=[
  [1,'Crocin 500mg','Paracetamol 500mg','💊','cipla','Fever & Pain',85,'strip x100',true,'Fever, headache, body pain, toothache.',false],
  [2,'Dolo 650','Paracetamol 650mg','💊','mankind','Fever & Pain',110,'strip x100',true,'High grade fever, post vaccination fever.',false],
  [3,'Combiflam','Ibuprofen + Paracetamol','🔴','sanofi','Fever & Pain',145,'strip x100',true,'Fever with inflammation, joint pain, muscle pain.',false],
  [4,'Brufen 400mg','Ibuprofen 400mg','🔴','abbott','Fever & Pain',180,'box of 100',true,'Arthritis, dental pain, menstrual pain.',false],
  [5,'Voveran 50mg','Diclofenac 50mg','🟠','novartis','Fever & Pain',160,'box of 100',true,'Musculoskeletal pain, sprains, backache.',false],
  [6,'Nimesulide 100mg','Nimesulide','🟡','cipla','Fever & Pain',140,'box of 100',true,'Fever, acute pain, dysmenorrhoea.',false],
  [7,'Aceclofenac 100mg','Aceclofenac','🔴','sun','Fever & Pain',140,'box of 100',true,'Arthritis pain, sports injuries.',false],
  [8,'Aspirin 75mg','Aspirin EC','🟤','bayer','Fever & Pain',95,'box of 100',true,'Blood clot prevention, heart attack prevention.',true],
  [9,'Tramadol 50mg','Tramadol HCl','🟣','sun','Fever & Pain',280,'strip x50',true,'Moderate to severe pain.',false],
  [10,'Saridon','Propyphenazone + Paracetamol','💊','bayer','Fever & Pain',120,'strip x100',true,'Headache, migraine, toothache, body pain.',false],
  [11,'Glycomet 500mg','Metformin 500mg','🩺','sun','Diabetes',140,'box of 100',true,'Type 2 diabetes management.',true],
  [12,'Glycomet 1gm','Metformin 1000mg','🩺','sun','Diabetes',220,'box of 100',true,'Type 2 diabetes, high blood sugar.',true],
  [13,'Amaryl 2mg','Glimepiride 2mg','🩺','sanofi','Diabetes',320,'box of 100',true,'Type 2 diabetes, stimulates insulin.',true],
  [14,'Jardiance 10mg','Empagliflozin 10mg','🩺','pfizer','Diabetes',2400,'strip x10',true,'Type 2 diabetes, heart failure risk reduction.',true],
  [15,'Januvia 100mg','Sitagliptin 100mg','🩺','merck','Diabetes',1800,'strip x14',true,'Type 2 diabetes, blood glucose control.',true],
  [16,'Lantus Insulin','Insulin Glargine','💉','sanofi','Diabetes',850,'1 vial',true,'Long-acting insulin for diabetes.',true],
  [17,'Pioglit 15mg','Pioglitazone 15mg','🩺','sun','Diabetes',280,'box of 100',true,'Type 2 diabetes, insulin resistance.',true],
  [21,'Augmentin 625','Amoxicillin + Clavulanate','⚕️','gsk','Antibiotics',580,'strip x10',true,'Respiratory, urinary, skin infections.',false],
  [22,'Azithral 500','Azithromycin 500mg','⚕️','ipca','Antibiotics',320,'strip x3',true,'Respiratory, typhoid, skin infections.',false],
  [23,'Ciprobid 500','Ciprofloxacin 500mg','⚕️','cadila','Antibiotics',180,'box of 100',true,'UTI, respiratory, gastrointestinal infections.',false],
  [24,'Mox 500','Amoxicillin 500mg','⚕️','cipla','Antibiotics',140,'box of 100',true,'Ear, nose, throat, respiratory infections.',false],
  [25,'Metrogyl 400','Metronidazole 400mg','⚕️','jbchem','Antibiotics',110,'box of 100',true,'Dental, intestinal, amoeba infections.',false],
  [32,'Amlokind 5','Amlodipine 5mg','❤️','mankind','Heart & BP',90,'box of 100',true,'High blood pressure, angina.',true],
  [33,'Telma 40','Telmisartan 40mg','❤️','glenmark','Heart & BP',180,'box of 100',true,'High blood pressure, heart failure.',true],
  [34,'Atenolol 50mg','Atenolol 50mg','❤️','ipca','Heart & BP',85,'box of 100',true,'High blood pressure, angina, arrhythmia.',true],
  [35,'Atorva 10','Atorvastatin 10mg','❤️','cipla','Heart & BP',180,'box of 100',true,'High cholesterol, heart attack prevention.',true],
  [36,'Ecosprin 75','Aspirin 75mg EC','❤️','cipla','Heart & BP',60,'box of 100',true,'Blood clot prevention.',true],
  [41,'Omez 20','Omeprazole 20mg','🟡','dr','Acidity',120,'box of 100',true,'Acidity, GERD, stomach ulcers.',true],
  [42,'Pan 40','Pantoprazole 40mg','🟡','alkem','Acidity',180,'box of 100',true,'Severe acidity, GERD, gastric ulcers.',true],
  [43,'Razo 20','Rabeprazole 20mg','🟡','sun','Acidity',160,'box of 100',true,'Acidity, peptic ulcers, GERD.',true],
  [45,'Domperidone 10mg','Domperidone','🔵','cipla','Acidity',90,'box of 100',true,'Nausea, vomiting, fullness, bloating.',false],
  [46,'Digene Tablet','Aluminium+Mg+Simethicone','⚪','abbott','Acidity',80,'box of 100',true,'Instant acidity, heartburn, gas relief.',false],
  [49,'Shelcal 500','Calcium + Vitamin D3','🦴','torrent','Vitamins',280,'box of 100',true,'Calcium deficiency, osteoporosis.',true],
  [50,'Calcirol 60K','Vitamin D3 60000 IU','☀️','cadila','Vitamins',280,'strip x4',true,'Vitamin D deficiency, bone health.',false],
  [51,'Becosules','Vitamin B Complex + C','💊','pfizer','Vitamins',220,'box of 100',true,'B vitamin deficiency, immunity.',true],
  [52,'Neurobion Forte','Vitamin B1+B6+B12','💊','merck','Vitamins',160,'box of 100',true,'Peripheral neuropathy, B vitamin deficiency.',true],
  [53,'Limcee 500mg','Vitamin C 500mg','🟠','abbott','Vitamins',110,'box of 100',true,'Vitamin C deficiency, immunity boost.',false],
  [54,'Folic Acid 5mg','Folic Acid 5mg','💊','cipla','Vitamins',60,'box of 100',true,'Folate deficiency, pregnancy care.',true],
  [55,'Mecobalamin 500mcg','Methylcobalamin 500mcg','💊','sun','Vitamins',180,'strip x10',true,'Vitamin B12 deficiency, neuropathy.',true],
  [56,'Vitamin E 400mg','Tocopheryl Acetate 400mg','🌿','sun','Vitamins',220,'strip x30',true,'Vitamin E deficiency, skin health, antioxidant.',false],
  [57,'Vitamin A 50000 IU','Retinol 50000 IU','🟡','cipla','Vitamins',180,'strip x10',true,'Vitamin A deficiency, night blindness.',false],
  [58,'Zinc Sulphate 20mg','Zinc Sulphate','💊','sun','Vitamins',75,'box of 100',true,'Zinc deficiency, immunity, wound healing.',false],
  [59,'Omega 3 1000mg','Fish Oil Omega 3','🐟','dr','Vitamins',380,'strip x30',true,'Heart health, cholesterol, brain function.',false],
  [60,'Multivitamin Tablet','Multi Vitamin + Minerals','💊','abbott','Vitamins',320,'strip x30',true,'General health, energy, immunity support.',false],
  [61,'Vitamin D3 + K2','Cholecalciferol + MK7','☀️','torrent','Vitamins',480,'strip x30',true,'Bone health, calcium absorption, immunity.',true],
  [70,'Benadryl Cough','Diphenhydramine + Menthol','🍯','gsk','Cough & Cold',180,'12 bottles',true,'Dry cough, throat irritation.',false],
  [71,'Ascoril LS','Levosalbutamol + Ambroxol','🍯','glenmark','Cough & Cold',260,'12 bottles',true,'Productive cough, bronchitis.',false],
  [72,'Cetirizine 10mg','Cetirizine HCl 10mg','🤧','cipla','Cough & Cold',90,'box of 100',true,'Allergic rhinitis, urticaria.',true],
  [73,'Montair LC','Montelukast + Levocetirizine','🤧','cipla','Cough & Cold',220,'box of 100',true,'Allergic rhinitis, skin allergy.',true],
  [80,'Betadine Oint','Povidone Iodine 5%','🧴','gsk','Skin Care',140,'24 tubes',true,'Wound infection, skin antiseptic.',false],
  [81,'Soframycin','Framycetin Sulphate','🧴','sanofi','Skin Care',120,'24 tubes',true,'Minor skin infections, wounds, burns.',false],
  [82,'Candid Cream','Clotrimazole 1%','🧴','glenmark','Skin Care',95,'24 tubes',true,'Fungal skin infections, ringworm.',false],
  [83,'Calamine Lotion','Calamine + Zinc Oxide','🧴','ipca','Skin Care',75,'12 bottles',true,'Sunburn, insect bites, heat rash.',false],
  [84,'Eumosone Cream','Clobetasol 0.05%','🧴','gsk','Skin Care',130,'24 tubes',true,'Severe skin inflammation, psoriasis.',false],
  [85,'Lacto Calamine','Calamine SPF Lotion','🧴','piramal','Skin Care',180,'12 bottles',true,'Oily skin, acne control, UV protection.',false],
  [86,'Moisturex Soft','Urea + Lactic Acid Cream','🧴','cipla','Skin Care',220,'24 tubes',true,'Dry skin, rough skin, moisturizing.',false],
  [87,'Kojivit Cream','Kojic Acid + Arbutin','🧴','micro','Skin Care',280,'24 tubes',true,'Skin lightening, dark spots, pigmentation.',false],
  [88,'Acne-n-Pimple','Clindamycin + Nicotinamide','🧴','himalaya','Skin Care',150,'24 tubes',true,'Acne, pimples, oily skin.',false],
  [90,'Ketoconazole Shampoo','Ketoconazole 2%','🧴','glenmark','Hair Care',180,'12 bottles',true,'Dandruff, seborrheic dermatitis, scalp fungal.',false],
  [91,'Minoxidil 5%','Minoxidil Solution','💧','dr','Hair Care',480,'6 bottles',true,'Male pattern baldness, hair loss treatment.',false],
  [92,'Finasteride 1mg','Finasteride','💊','cipla','Hair Care',580,'strip x28',true,'Male pattern hair loss, androgenic alopecia.',true],
  [93,'T-Gel Shampoo','Coal Tar 1%','🧴','johnson','Hair Care',220,'12 bottles',true,'Dandruff, psoriasis, seborrhoeic dermatitis.',false],
  [94,'Hairfall Control','Redensyl + Procapil Serum','💧','himalaya','Hair Care',380,'12 bottles',true,'Hair fall reduction, scalp nourishment.',false],
  [95,'Biotinax Tablet','Biotin 10000mcg','💊','mankind','Hair Care',320,'strip x30',true,'Hair growth, nail strength, biotin deficiency.',false],
  [100,'Thyronorm 25mcg','Levothyroxine 25mcg','🦋','abbott','Thyroid',180,'strip x100',true,'Hypothyroidism, thyroid hormone replacement.',true],
  [101,'Thyronorm 50mcg','Levothyroxine 50mcg','🦋','abbott','Thyroid',220,'strip x100',true,'Hypothyroidism, thyroid replacement.',true],
  [102,'Thyronorm 100mcg','Levothyroxine 100mcg','🦋','abbott','Thyroid',280,'strip x100',true,'Hypothyroidism, post thyroid surgery.',true],
  [110,'Pregabalin 75mg','Pregabalin 75mg','🔵','pfizer','Neurological',380,'strip x10',true,'Neuropathic pain, fibromyalgia, epilepsy.',true],
  [111,'Gabapentin 300mg','Gabapentin 300mg','🔵','pfizer','Neurological',280,'strip x10',true,'Epilepsy, neuropathic pain.',true],
  [112,'Sumatriptan 50mg','Sumatriptan 50mg','🧠','sun','Neurological',320,'strip x6',true,'Migraine attack treatment.',false],
  [120,'Fluconazole 150mg','Fluconazole 150mg','🍄','cipla','Antifungal',140,'strip x4',true,'Vaginal candidiasis, oral thrush.',false],
  [121,'Itraconazole 100mg','Itraconazole','🍄','cipla','Antifungal',280,'strip x10',true,'Fungal nail infections, systemic fungal.',false],
  [122,'Terbinafine 250mg','Terbinafine','🍄','novartis','Antifungal',320,'strip x14',true,'Ringworm, nail fungus, athlete foot.',false],
  [130,'Shelcal CT','Calcium + D3 + K2','🦴','torrent','Bone & Joint',380,'strip x30',true,'Calcium deficiency, osteoporosis.',true],
  [131,'Glucosamine 500mg','Glucosamine Sulphate','🦴','cadila','Bone & Joint',380,'strip x30',true,'Osteoarthritis, joint pain, cartilage.',true],
  [132,'Thiocolchicoside 4mg','Thiocolchicoside','🦴','sun','Bone & Joint',220,'box of 100',true,'Muscle spasm, backache, neck pain.',false],
  [140,'Sertraline 50mg','Sertraline 50mg','🧠','pfizer','Psychiatric',280,'box of 100',true,'Depression, anxiety, OCD, PTSD.',true],
  [141,'Escitalopram 10mg','Escitalopram 10mg','🧠','sun','Psychiatric',220,'box of 100',true,'Depression, anxiety disorder.',true],
  [142,'Alprazolam 0.25mg','Alprazolam 0.25mg','🧠','pfizer','Psychiatric',110,'box of 100',true,'Anxiety disorder, panic disorder.',true],
  [150,'Asthalin Inhaler','Salbutamol 100mcg','💨','cipla','Respiratory',180,'6 inhalers',true,'Acute asthma attack, bronchospasm.',false],
  [151,'Foracort 200','Formoterol + Budesonide','💨','cipla','Respiratory',580,'1 inhaler',true,'Asthma maintenance, COPD control.',true],
  [160,'Prednisolone 5mg','Prednisolone 5mg','💊','pfizer','Hormones',90,'box of 100',true,'Inflammation, asthma, allergies.',true],
  [161,'Dexamethasone 0.5mg','Dexamethasone','💊','gsk','Hormones',70,'box of 100',true,'Inflammation, allergies.',false],
  [200,'Benadryl Syrup','Diphenhydramine Syrup','🍶','gsk','Syrups & Tonics',95,'12 bottles',true,'Dry cough, cold, throat irritation syrup.',false],
  [201,'Ascoril Syrup','Levosalbutamol Syrup','🍶','glenmark','Syrups & Tonics',120,'12 bottles',true,'Productive cough, bronchitis syrup.',false],
  [202,'Alex Syrup','Chlorpheniramine Syrup','🍶','gsk','Syrups & Tonics',110,'12 bottles',true,'Cold, cough, runny nose syrup.',false],
  [203,'Corex Syrup','Chlorpheniramine+Codeine','🍶','pfizer','Syrups & Tonics',140,'12 bottles',true,'Severe cough, bronchitis syrup.',false],
  [204,'Zedex Syrup','Dextromethorphan Syrup','🍶','cipla','Syrups & Tonics',95,'12 bottles',true,'Dry cough, nasal congestion syrup.',false],
  [205,'Liv.52 Syrup','Herbal Liver Tonic','🍶','himalaya','Syrups & Tonics',180,'12 bottles',true,'Liver protection, appetite improvement tonic.',false],
  [206,'Zandu Pancharishta','Herbal Digestive Tonic','🍶','emami','Syrups & Tonics',220,'12 bottles',true,'Digestive health, acidity, bloating tonic.',false],
  [207,'Darolac Syrup','Probiotic Syrup','🍶','alkem','Syrups & Tonics',160,'12 bottles',true,'Diarrhoea, gut health, probiotic syrup.',false],
  [208,'Iron Tonic Fefol','Ferrous + Folic Syrup','🍶','gsk','Syrups & Tonics',120,'12 bottles',true,'Iron deficiency anaemia, pregnancy tonic.',true],
  [209,'B-Complex Syrup','Vitamin B Complex Syrup','🍶','pfizer','Syrups & Tonics',110,'12 bottles',true,'B vitamin deficiency, energy tonic.',false],
  [210,'Chyawanprash','Herbal Immunity Tonic','🍯','dabur','Syrups & Tonics',280,'12 jars',true,'Immunity booster, general health tonic.',false],
  [211,'Sucralfate Syrup','Sucralfate 1g/5ml','🍶','cipla','Syrups & Tonics',140,'12 bottles',true,'Peptic ulcer, gastritis syrup.',false],
  [300,'Surgical Gloves L','Latex Exam Gloves Large','🧤','bd','Medical Accessories',380,'box x100',true,'Examination, surgery, wound dressing.',false],
  [301,'Surgical Gloves M','Latex Exam Gloves Medium','🧤','bd','Medical Accessories',380,'box x100',true,'Examination, surgery, wound dressing.',false],
  [302,'Surgical Gloves S','Latex Exam Gloves Small','🧤','bd','Medical Accessories',360,'box x100',true,'Paediatric examination, minor procedures.',false],
  [303,'Syringe 2ml','Disposable Syringe 2ml','💉','romsons','Medical Accessories',180,'box x100',true,'Injection administration, blood sampling.',false],
  [304,'Syringe 5ml','Disposable Syringe 5ml','💉','romsons','Medical Accessories',220,'box x100',true,'Injection, IV administration.',false],
  [305,'Syringe 10ml','Disposable Syringe 10ml','💉','romsons','Medical Accessories',280,'box x100',true,'Large volume injection, irrigation.',false],
  [306,'Surgical Scissors','Stainless Steel Scissors','✂️','romsons','Medical Accessories',480,'box x12',true,'Wound dressing, suture cutting, bandage.',false],
  [307,'Crepe Bandage 4"','Crepe Bandage 4 inch','🩹','romsons','Medical Accessories',280,'box x12',true,'Sprains, strains, support bandaging.',false],
  [308,'Cotton Roll 500g','Absorbent Cotton Roll','🌿','johnson','Medical Accessories',320,'box x12',true,'Wound cleaning, dressing.',false],
  [309,'Surgical Tape 3M','Micropore Surgical Tape','🩹','3m','Medical Accessories',280,'box x12',true,'Wound dressing, IV line fixation.',false],
  [310,'Digital Thermometer','Clinical Thermometer','🌡️','omron','Medical Accessories',580,'box x6',true,'Body temperature measurement.',false],
  [311,'BP Monitor','Automatic BP Machine','💓','omron','Medical Accessories',2800,'box x1',true,'Blood pressure monitoring, hypertension.',true],
  [312,'Glucometer Kit','Blood Glucose Monitor','🩸','accu','Medical Accessories',1200,'kit',true,'Blood sugar monitoring for diabetics.',true],
  [313,'Nebulizer Machine','Compressor Nebulizer','💨','omron','Medical Accessories',2200,'box x1',true,'Asthma, COPD, respiratory treatment.',false],
  [314,'Pulse Oximeter','SpO2 Pulse Oximeter','💓','caretaker','Medical Accessories',980,'box x6',true,'Oxygen saturation, pulse rate monitoring.',false],
  [315,'IV Cannula 20G','IV Cannula 20 Gauge','💉','bd','Medical Accessories',280,'box x50',true,'IV access, fluid administration.',false],
  [316,'Face Mask N95','N95 Respirator Mask','😷','3m','Medical Accessories',680,'box x20',true,'Infection prevention, dust protection.',false],
  [317,'Surgical Mask Box','3-ply Surgical Mask','😷','3m','Medical Accessories',280,'box x50',true,'General infection prevention.',false],
  [318,'Urine Bag 2L','Urinary Drainage Bag','🔵','romsons','Medical Accessories',320,'box x20',true,'Urinary catheterisation, drainage.',false],
  [400,'Volini Gel','Diclofenac + Linseed Oil','🟢','sanofi','Ointments',180,'24 tubes',true,'Joint pain, muscle pain, sports injuries.',false],
  [401,'Moov Cream','Diclofenac Diethylamine','🟢','reckitt','Ointments',160,'24 tubes',true,'Back pain, neck pain, muscle stiffness.',false],
  [402,'Iodex Balm','Methyl Salicylate Balm','🟤','gsk','Ointments',140,'24 tubes',true,'Pain relief, muscle relaxant balm.',false],
  [403,'Boroline Cream','Zinc Oxide Antiseptic','⚪','gcpl','Ointments',95,'24 tubes',true,'Skin moisturiser, antiseptic cream.',false],
  [404,'Burnol Cream','Silver Sulphadiazine','🟡','boots','Ointments',120,'24 tubes',true,'Burns, scalds, wound antiseptic.',false],
  [405,'Neosporin Oint','Polymyxin B + Neomycin','🟡','johnson','Ointments',180,'24 tubes',true,'Infected wounds, cuts, abrasions.',false],
  [406,'Panderm Cream','Clobetasol+Neomycin+Miconazole','🟤','sun','Ointments',140,'24 tubes',true,'Mixed skin infections, eczema.',false],
  [407,'Tenovate Cream','Clobetasol 0.05%','🟤','gsk','Ointments',130,'24 tubes',true,'Psoriasis, eczema, severe inflammation.',false],
  [408,'Fucidin Cream','Fusidic Acid 2%','🟡','leo','Ointments',220,'24 tubes',true,'Skin infections, impetigo, infected wounds.',false],
  [409,'Clotrimazole Cream','Clotrimazole 1%','🟢','cipla','Ointments',85,'24 tubes',true,'Fungal infections, ringworm, athlete foot.',false],
  [410,'Tacrolimus 0.1%','Tacrolimus Ointment','⚪','glenmark','Ointments',380,'24 tubes',true,'Atopic dermatitis, eczema.',false],
  [500,'Tramadol Inj','Tramadol 50mg Injection','💉','sun','Injections',320,'box x10',true,'Severe post-operative pain relief.',false],
  [501,'Ondansetron Inj','Ondansetron 2mg/ml','💉','cipla','Injections',280,'box x10',true,'Nausea, vomiting prevention injection.',false],
  [502,'Diclofenac Inj','Diclofenac 75mg/3ml','💉','novartis','Injections',220,'box x10',true,'Acute pain, inflammation injection.',false],
  [503,'Dexamethasone Inj','Dexamethasone 4mg/ml','💉','gsk','Injections',180,'box x10',true,'Severe inflammation, allergic reactions.',false],
  [504,'Vitamin B12 Inj','Methylcobalamin 1500mcg','💉','sun','Injections',380,'box x10',true,'Severe B12 deficiency, neuropathy.',true],
  [505,'Insulin Regular','Regular Human Insulin','💉','sanofi','Injections',480,'box x10',true,'Diabetes management, emergency hyperglycaemia.',true],
  [506,'Normal Saline 500ml','NaCl 0.9% IV Fluid','💧','baxter','Injections',120,'box x12',true,'IV fluid replacement, medication dilution.',false],
  [507,'Ringer Lactate','Lactated Ringer Solution','💧','baxter','Injections',130,'box x12',true,'Fluid resuscitation, surgery, burns.',false],
  [508,'Dextrose 5% 500ml','Dextrose IV Fluid','💧','baxter','Injections',130,'box x12',true,'Energy supplement, hypoglycaemia treatment.',false],
  [600,'Ciprofloxacin Eye','Ciprofloxacin 0.3% Eye Drop','👁️','cipla','Eye & Ear',95,'24 bottles',true,'Bacterial eye infections, conjunctivitis.',false],
  [601,'Tobramycin Eye Drop','Tobramycin 0.3%','👁️','alcon','Eye & Ear',180,'24 bottles',true,'Eye infections, corneal ulcers.',false],
  [602,'Timolol Eye Drop','Timolol 0.5%','👁️','cipla','Eye & Ear',140,'24 bottles',true,'Glaucoma, raised eye pressure.',true],
  [603,'Tears Naturale','Artificial Tears Lubricant','👁️','alcon','Eye & Ear',160,'24 bottles',true,'Dry eyes, eye irritation, lubricant.',false],
  [604,'Otosporin Ear Drop','Polymyxin+Neomycin+HC','👂','johnson','Eye & Ear',120,'24 bottles',true,'Ear infections, swimmer ear, otitis.',false],
  [605,'Waxsol Ear Drop','Docusate Sodium','👂','napp','Eye & Ear',95,'24 bottles',true,'Ear wax removal, blocked ear.',false]
];
 
var PRODS=RAW.map(function(r){var brand=BR[r[4]]||r[4];return{id:r[0],n:r[1],gen:r[2],e:r[3],bk:r[4],brand:brand,c:r[5],p:r[6],u:r[7],s:r[8],uses:r[9],mon:r[10],srch:(r[1]+' '+r[2]+' '+brand+' '+r[5]+' '+r[9]).toLowerCase()};});
 
var DEF_PRV={1:[{nm:'Suresh Medical',sh:'Chennai',r:5,t:'Crocin sells very fast — best price on ASK Medicine!',d:'10/03/2025'}],11:[{nm:'Ramesh Pharmacy',sh:'Coimbatore',r:5,t:'Glycomet 500 quality is excellent.',d:'12/03/2025'}],21:[{nm:'Kumar Medical',sh:'Madurai',r:4,t:'Augmentin always in demand.',d:'08/03/2025'}],32:[{nm:'Priya Stores',sh:'Salem',r:5,t:'Amlodipine always available!',d:'14/03/2025'}]};
var DEF_GRV=[{nm:'Ramesh Medical Hall',sh:'Chennai',r:5,t:'Outstanding platform! All monthly stock arrives on time. Delivery is fast and medicines are 100% genuine.',d:'25/03/2025'},{nm:'Priya Medical Store',sh:'Coimbatore',r:5,t:'ASK Medicine saved me 30% on bulk costs. Very easy to use.',d:'20/03/2025'},{nm:'Kumar Pharma',sh:'Madurai',r:4,t:'Professional platform. Support responds quickly.',d:'15/03/2025'},{nm:'Selvam Medical',sh:'Salem',r:5,t:'Using ASK Medicine for 6 months. Never disappointed.',d:'10/03/2025'}];
 
/* ── NAVIGATION ── */
function go(id){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('on');});
  var pg=D(id);if(pg)pg.classList.add('on');
  window.scrollTo(0,0);
}
function navTo(id){
  closeSB();closeCart();go(id);
  if(id==='pg-home')renderHome();
  if(id==='pg-wishlist')renderWL();
  if(id==='pg-feedback')renderGRvs();
  if(id==='pg-orders')renderOrders();
}
 
/* ── AUTH ── */
function socialLogin(provider){
  var email=prompt('Enter your '+(provider==='google'?'Google':'Facebook')+' email:');
  if(!email||!isEmail(email)){alert('Invalid email!');return;}
  var u=S.users.find(function(x){return x.email===email;});
  if(!u){u={name:'Google User',phone:'0000000000',shop:'My Medical Shop',loc:'Tamil Nadu',email:email,cntry:'India',state:'Tamil Nadu',pass:''};S.users.push(u);}
  S.cu=u;toast('✅ Logged in!');go('pg-home');renderHome();setTimeout(showReminder,3000);
}
function doLogin(){
  var email=D('li-email').value.trim(),pass=D('li-pass').value;
  hideAlert('li-err');hideFE('li-email-err');hideFE('li-pass-err');
  var ok=true;
  if(!email||!isEmail(email)){showFE('li-email-err','Valid email required');D('li-email').classList.add('err-inp');ok=false;}else D('li-email').classList.remove('err-inp');
  if(!pass){showFE('li-pass-err','Password cannot be empty');ok=false;}
  if(!ok)return;
  var u=S.users.find(function(x){return x.email===email&&x.pass===pass;});
  if(!u){showAlert('li-err','err','❌ Incorrect email or password.');return;}
  S.cu=u;go('pg-home');renderHome();setTimeout(showReminder,3000);
}
function doRegister(){
  var name=D('rg-name').value.trim(),phone=D('rg-phone').value.trim(),shop=D('rg-shop').value.trim(),loc=D('rg-loc').value.trim(),email=D('rg-email').value.trim(),cntry=D('rg-country').value,state=D('rg-state').value,pass=D('rg-pass').value;
  hideAlert('rg-err');hideFE('rg-email-err');hideFE('rg-pass-err');
  if(!name||!phone||!shop||!loc||!cntry||!state){showAlert('rg-err','err','❌ All fields are mandatory.');return;}
  if(!isPhone(phone)){showAlert('rg-err','err','❌ Enter valid 10-digit mobile.');return;}
  if(!isEmail(email)){showFE('rg-email-err','Valid email required');D('rg-email').classList.add('err-inp');return;}else D('rg-email').classList.remove('err-inp');
  if(pass.length<6){showFE('rg-pass-err','Min 6 characters required');return;}
  if(S.users.find(function(x){return x.email===email;})){showAlert('rg-err','err','❌ Email already registered.');return;}
  S.users.push({name:name,phone:phone,shop:shop,loc:loc,email:email,cntry:cntry,state:state,pass:pass});
  toast('✅ Account created! Please login.');go('pg-login');
}
function doForgot(){
  var email=D('fg-email').value.trim();
  hideAlert('fg-err');hideAlert('fg-ok');hideFE('fg-email-err');
  if(!email||!isEmail(email)){showFE('fg-email-err','Enter valid email');return;}
  if(!S.users.find(function(x){return x.email===email;})){showAlert('fg-err','err','❌ No account found.');return;}
  showAlert('fg-ok','ok','✅ Reset link sent to '+email);
}
function doLogout(){S.cu=null;S.cart=[];S.wl=[];go('pg-login');closeSB();}
 
/* ── REMINDER ── */
function showReminder(){
  if(!S.cu)return;
  var names=PRODS.filter(function(p){return p.mon;}).slice(0,5).map(function(p){return p.n;}).join(', ');
  D('rem-msg').textContent='வணக்கம் '+S.cu.name+'! 🙏\n\nMonthly medicines due:\n'+names+'\n\nOrder now!\n📞 +91 8807632324';
  D('rem-modal').classList.add('on');
}
 
/* ── HOME RENDER ── */
function renderHome(){
  var cu=S.cu;if(!cu)return;
  var h=new Date().getHours();
  D('h-greet').textContent=(h<12?'Good morning ☀️':h<17?'Good afternoon 🌤️':'Good evening 🌙')+', '+cu.name+'!';
  D('sb-av').textContent=cu.name[0].toUpperCase();
  D('sb-nm').textContent=cu.name;
  D('sb-sh').textContent='🏥 '+cu.shop;
  D('sb-ph').textContent='📞 '+cu.phone;
  D('sb-em').textContent='✉️ '+cu.email;
  D('sb-lc').textContent='📍 '+cu.loc+', '+cu.state;
  buildCats();renderFiltered();updateBadges();
}
function buildCats(){
  var el=D('cat-scroll');if(!el)return;
  el.innerHTML=CATS.map(function(c){return'<div class="cat-tab'+(c==='All'?' on':'')+'" onclick="setCat(this,\''+c.replace(/'/g,"\\'")+'\')">'+c+'</div>';}).join('');
}
function setCat(el,cat){
  document.querySelectorAll('.cat-tab').forEach(function(t){t.classList.remove('on');});
  el.classList.add('on');S.cat=cat;renderFiltered();
}
function getFiltered(){
  return PRODS.filter(function(p){return(S.cat==='All'||p.c===S.cat)&&(!S.srch||p.srch.indexOf(S.srch)>=0);});
}
function renderFiltered(){
  var list=getFiltered();
  D('p-lbl').textContent=S.srch?'Results for "'+D('srch').value+'"':(S.cat==='All'?'All Products':S.cat);
  D('p-cnt').textContent=list.length+' product'+(list.length!==1?'s':'');
  renderGrid(list,D('p-grid'));
}
function renderGrid(list,grid){
  if(!grid)return;
  if(!list.length){grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:48px;color:#8b949e"><div style="font-size:2.5rem">🔍</div><div style="font-size:1rem;font-weight:700;margin:8px 0">No products found</div><div style="font-size:.78rem">Try different keyword or category</div></div>';return;}
  grid.innerHTML=list.map(function(p){
    var inW=S.wl.indexOf(p.id)>=0,inC=cartHas(p.id);
    var body='<div class="pc-brand">'+p.brand+'</div><div class="pc-name">'+p.n+'</div><div class="pc-cat">'+p.c+'</div><div class="pc-price">₹'+p.p+' <small>/ '+p.u+'</small></div>';
    if(p.s){body+='<div class="pc-act" onclick="event.stopPropagation()"><button class="b-w'+(inW?' on':'')+'" id="bw'+p.id+'" onclick="toggleWL('+p.id+')">'+(inW?'❤️':'🤍')+' Save</button><button class="b-c'+(inC?' on':'')+'" id="bc'+p.id+'" onclick="addCart('+p.id+')">'+(inC?'✅':'🛒')+' Add</button></div>';}
    else{body+='<div class="oos-note" onclick="event.stopPropagation()">⚠️ Out of Stock</div>';}
    return'<div class="pc'+(p.s?'':' oos')+'" onclick="openDetail('+p.id+')">'+'<div class="pc-img">'+p.e+(p.s?'':'<div class="oos-tag">OOS</div>')+'</div><div class="pc-body">'+body+'</div></div>';
  }).join('');
}
function handleSearch(v){S.srch=v.toLowerCase().trim();D('s-clr').style.display=v?'block':'none';document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on');});renderFiltered();}
function clearSearch(){D('srch').value='';D('s-clr').style.display='none';S.srch='';document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on');});renderFiltered();}
function chipS(el,term){document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on');});el.classList.add('on');D('srch').value=term;D('s-clr').style.display='block';S.srch=term.toLowerCase();renderFiltered();}
 
/* ── PRODUCT DETAIL ── */
function openDetail(id){
  var p=getProd(id);if(!p)return;
  S.pdId=id;S.pdStar=0;
  D('pd-img').innerHTML=p.e+(p.s?'':'<div class="pd-oos-tag">Out of Stock</div>');
  D('pd-brand').textContent=p.brand;D('pd-name').textContent=p.n;D('pd-generic').textContent=p.gen;
  D('pd-price').textContent='₹'+p.p;D('pd-unit').textContent='Wholesale price per '+p.u;
  D('pdi-brand').textContent=p.brand;D('pdi-gen').textContent=p.gen;D('pdi-cat').textContent=p.c;
  D('pdi-unit').textContent=p.u;
  D('pdi-stock').innerHTML=p.s?'<span style="color:#00c896">✅ In Stock</span>':'<span style="color:#f85149">❌ Out of Stock</span>';
  D('pdi-price').textContent='₹'+p.p+' per '+p.u;D('pd-uses').textContent=p.uses;
  D('notify-card').style.display=p.s?'none':'block';
  hideAlert('notify-err');hideAlert('notify-ok');if(D('notify-inp'))D('notify-inp').value='';
  D('pd-sp-row').innerHTML=[1,2,3,4,5].map(function(n){return'<span class="sp" id="pds'+n+'" onclick="setPdStar('+n+')">⭐</span>';}).join('');
  if(D('pd-rv-ta'))D('pd-rv-ta').value='';
  hideAlert('pd-rv-err');hideAlert('pd-rv-ok');
  renderPdRvs(id);buildPdBar(p);go('pg-detail');updateBadges();
}
function buildPdBar(p){
  var inW=S.wl.indexOf(p.id)>=0,inC=cartHas(p.id);
  var h='<button class="btn ghost icon-only" id="pd-wb" onclick="toggleWL('+p.id+');updatePdWish('+p.id+')">'+(inW?'❤️':'🤍')+'</button>';
  if(p.s){h+='<button class="btn'+(inC?' ghost':'')+'" id="pd-cb" onclick="addCart('+p.id+');updatePdCart('+p.id+')">'+(inC?'✅ Added':'🛒 Add to Cart')+'</button><button class="btn blue" onclick="buyNow('+p.id+')">⚡ Buy Now</button>';}
  else{h+='<button class="btn ghost" style="flex:1" disabled>⚠️ Out of Stock</button><button class="btn red" onclick="D(\'notify-card\').scrollIntoView({behavior:\'smooth\'})">🔔 Notify Me</button>';}
  D('pd-bar').innerHTML=h;
}
function updatePdWish(id){var b=D('pd-wb');if(b)b.textContent=(S.wl.indexOf(id)>=0?'❤️':'🤍');}
function updatePdCart(id){var b=D('pd-cb');if(b){b.className='btn ghost';b.textContent='✅ Added';}}
function setPdStar(n){S.pdStar=n;[1,2,3,4,5].forEach(function(i){var s=D('pds'+i);if(s)s.className='sp'+(i<=n?' on':'');});}
function submitNotify(){
  var ph=D('notify-inp').value.trim();
  hideAlert('notify-err');hideAlert('notify-ok');
  if(!isPhone(ph)){showAlert('notify-err','err','❌ Valid 10-digit number required.');return;}
  showAlert('notify-ok','ok','✅ You will be notified on WhatsApp!');D('notify-inp').value='';
}
function submitPdRv(){
  var txt=D('pd-rv-ta').value.trim();hideAlert('pd-rv-err');hideAlert('pd-rv-ok');
  if(!S.pdStar){showAlert('pd-rv-err','err','Please select a star rating.');return;}
  if(txt.length<10){showAlert('pd-rv-err','err','Write at least 10 characters.');return;}
  if(!S.prvs[S.pdId])S.prvs[S.pdId]=[];
  S.prvs[S.pdId].unshift({nm:S.cu?S.cu.name:'Anonymous',sh:S.cu?S.cu.shop:'',r:S.pdStar,t:txt,d:new Date().toLocaleDateString()});
  D('pd-rv-ta').value='';S.pdStar=0;
  [1,2,3,4,5].forEach(function(i){var s=D('pds'+i);if(s)s.className='sp';});
  showAlert('pd-rv-ok','ok','✅ Review submitted!');renderPdRvs(S.pdId);
}
function renderPdRvs(id){
  var all=(S.prvs[id]||[]).concat(DEF_PRV[id]||[]);
  var st=['','⭐','⭐⭐','⭐⭐⭐','⭐⭐⭐⭐','⭐⭐⭐⭐⭐'];
  var avgEl=D('pd-avg');
  if(avgEl){
    if(all.length){var s=0;all.forEach(function(r){s+=r.r;});var av=(s/all.length).toFixed(1);avgEl.innerHTML='<span class="avg-num">'+av+'</span><div><span class="avg-stars">'+st[Math.round(parseFloat(av))]+'</span><span class="avg-lbl"> '+all.length+' review'+(all.length>1?'s':'')+'</span></div>';}
    else avgEl.innerHTML='<span style="font-size:.8rem;color:#8b949e">No reviews yet</span>';
  }
  var rl=D('pd-rv-list');if(!rl)return;
  rl.innerHTML=all.map(function(r){return'<div class="rv-mini"><div class="rv-mini-stars">'+st[r.r]+'</div><div class="rv-mini-txt">"'+r.t+'"</div><div class="rv-mini-auth"><div class="rv-mini-av">'+r.nm[0]+'</div><div><div class="rv-mini-nm">'+r.nm+'</div><div class="rv-mini-dt">'+(r.sh||'Shop Owner')+' · '+r.d+'</div></div></div></div>';}).join('');
}
 
/* ── WISHLIST ── */
function toggleWL(id){
  var i=S.wl.indexOf(id);if(i>=0)S.wl.splice(i,1);else S.wl.push(id);
  updateBadges();
  var b=D('bw'+id);if(b){var on=S.wl.indexOf(id)>=0;b.className='b-w'+(on?' on':'');b.textContent=(on?'❤️':'🤍')+' Save';}
  toast(S.wl.indexOf(id)>=0?'❤️ Added to wishlist!':'Removed from wishlist');
}
function renderWL(){
  var list=PRODS.filter(function(p){return S.wl.indexOf(p.id)>=0;});
  var g=D('wl-grid');if(!g)return;
  if(!list.length){g.innerHTML='<div style="text-align:center;padding:48px;color:#8b949e"><div style="font-size:2.5rem">❤️</div><div style="font-size:.95rem;margin-top:9px">Wishlist is empty</div></div>';return;}
  renderGrid(list,g);
}
 
/* ── CART ── */
function cartHas(id){return S.cart.some(function(c){return c.id===id;});}
function getCI(id){return S.cart.find(function(c){return c.id===id;})||null;}
function addCart(id){
  var p=getProd(id);if(!p||!p.s)return;
  var ex=getCI(id);if(ex)ex.qty++;else S.cart.push({id:id,qty:1});
  updateBadges();renderCP();
  var b=D('bc'+id);if(b){b.className='b-c on';b.textContent='✅ Add';}
  toast('🛒 Added to cart!');
}
function buyNow(id){
  var p=getProd(id);if(!p||!p.s)return;
  var ex=getCI(id);if(ex)ex.qty++;else S.cart.push({id:id,qty:1});
  updateBadges();closeCart();buildOrderPage();go('pg-order');
}
function remCart(id){S.cart=S.cart.filter(function(c){return c.id!==id;});renderCP();updateBadges();}
function chgQ(id,d){
  var item=getCI(id);if(!item)return;
  item.qty+=d;
  if(item.qty<=0)remCart(id);else{renderCP();updateBadges();}
}
function renderCP(){
  var body=D('cp-body'),foot=D('cp-foot');if(!body)return;
  if(!S.cart.length){body.innerHTML='<div class="empty-c"><div class="ec-ico">🛒</div><p>Cart is empty</p></div>';if(foot)foot.style.display='none';return;}
  var tot=0;
  body.innerHTML=S.cart.map(function(c){
    var p=getProd(c.id);if(!p)return'';tot+=p.p*c.qty;
    return'<div class="ci"><div class="ci-ico">'+p.e+'</div><div class="ci-info"><div class="ci-name">'+p.n+'</div><div class="ci-price">₹'+p.p+' × '+c.qty+' = ₹'+(p.p*c.qty).toLocaleString()+'</div><div class="q-row"><button class="q-btn" onclick="chgQ('+p.id+',-1)">−</button><span class="q-num">'+c.qty+'</span><button class="q-btn" onclick="chgQ('+p.id+',1)">+</button><button class="rm" onclick="remCart('+p.id+')">🗑️</button></div></div></div>';
  }).join('');
  if(D('cp-tot'))D('cp-tot').textContent='₹'+tot.toLocaleString();
  if(foot)foot.style.display='block';
}
function openCart(){D('cart-panel').classList.add('on');D('cp-ov').classList.add('on');renderCP();}
function closeCart(){D('cart-panel').classList.remove('on');D('cp-ov').classList.remove('on');}
function goToOrder(){closeCart();buildOrderPage();go('pg-order');}
function updateBadges(){
  var cc=S.cart.reduce(function(s,c){return s+c.qty;},0);
  ['cc','cc-d'].forEach(function(id){var el=D(id);if(el)el.textContent=cc;});
  var wc=D('wc');if(wc)wc.textContent=S.wl.length;
}
 
/* ── ORDER PAGE ── */
function buildOrderPage(){
  var tot=0;
  D('o-items').innerHTML=S.cart.map(function(c){
    var p=getProd(c.id);if(!p)return'';var s=p.p*c.qty;tot+=s;
    return'<div class="o-irow"><span class="o-iname">'+p.e+' '+p.n+' ×'+c.qty+'</span><span class="o-iprice">₹'+s.toLocaleString()+'</span></div>';
  }).join('');
  D('o-sub').textContent='₹'+tot.toLocaleString();
  D('o-total').textContent='₹'+tot.toLocaleString();
  var delEl=D('o-delivery');if(delEl)delEl.textContent='🚚 Expected Delivery: '+getDeliveryDate();
  S.selPmt='upi';
  document.querySelectorAll('.pay-opt').forEach(function(o){o.classList.remove('on');});
  var first=D('pay-upi');if(first)first.classList.add('on');
  D('btn-pay').style.display='none';D('btn-confirm').textContent='✅ Confirm Order';
}
function selPay(el,type){
  document.querySelectorAll('.pay-opt').forEach(function(o){o.classList.remove('on');});
  el.classList.add('on');S.selPmt=type;
  D('btn-pay').style.display=(type==='cod'?'none':'block');
  D('btn-confirm').textContent=(type==='cod'?'✅ Confirm Order':'✅ Confirm');
}
 
/* ── PLACE ORDER ── */
function placeOrder(){
  if(!S.cart.length){toast('⚠️ Your cart is empty!');return;}
  var oid='ASK'+Date.now().toString(36).toUpperCase().slice(-6);
  var tot=D('o-total').textContent;
  var cu=S.cu;
  var deliveryDate=getDeliveryDate();
  var pmtMap={upi:'UPI / GPay / PhonePe',card:'Credit/Debit Card',net:'Net Banking',cod:'Cash on Delivery',wallet:'Paytm / Wallet',emi:'No Cost EMI'};
  S.orders.unshift({id:oid,total:tot,date:new Date().toLocaleDateString('en-IN'),delivery:deliveryDate,payment:pmtMap[S.selPmt],items:S.cart.map(function(c){var p=getProd(c.id);return{name:p?p.n:'',qty:c.qty,price:p?p.p:0};})});
  D('s-oid').textContent='Order #'+oid;
  D('s-details').innerHTML=[['Payment',pmtMap[S.selPmt]],['Amount Paid',tot],['Delivery','FREE — Expected by '+deliveryDate],['Delivered To',cu?cu.shop:'Your Shop'],['Contact',cu?'+91 '+cu.phone:'-'],['Status','✅ Confirmed']].map(function(r){return'<div class="sd-row"><span>'+r[0]+'</span><strong>'+(r[0]==='Status'?'<span style="color:#00c896">'+r[1]+'</span>':r[1])+'</strong></div>';}).join('');
  var wamsg='Dear '+(cu?cu.name:'Customer')+',\n\nYour ASK Medicine Order *#'+oid+'* confirmed! 🎉\n\n💰 Amount: *'+tot+'*\n💳 Payment: *'+pmtMap[S.selPmt]+'*\n🚚 Delivery by: *'+deliveryDate+'*\n🏥 Shop: *'+(cu?cu.shop:'Your Shop')+'*\n\nThank you! 💊\n📞 +91 8807632324';
  var smsmsg='ASK Medicine: Order #'+oid+' confirmed! Amount: '+tot+'. Delivery by '+deliveryDate+'. Support: 8807632324';
  D('wa-msg').textContent=wamsg;D('sms-msg').textContent=smsmsg;
  if(cu&&cu.phone&&cu.phone!=='0000000000'){
    setTimeout(function(){window.open('https://wa.me/91'+cu.phone+'?text='+encodeURIComponent(wamsg),'_blank');},1500);
  }
  S.cart=[];updateBadges();go('pg-success');playSound();launchConfetti();
}
 
/* ── MY ORDERS ── */
function renderOrders(){
  var el=D('orders-list');if(!el)return;
  if(!S.orders.length){el.innerHTML='<div style="text-align:center;padding:48px;color:#8b949e"><div style="font-size:2.5rem">📦</div><div style="font-size:.95rem;margin-top:9px;font-weight:700">No orders yet</div><div style="font-size:.78rem;margin-top:4px">Place your first order!</div></div>';return;}
  el.innerHTML=S.orders.map(function(o){
    var items=o.items.map(function(i){return'<div style="font-size:.78rem;color:#8b949e;padding:2px 0">'+i.name+' × '+i.qty+'</div>';}).join('');
    return'<div style="background:#1c2128;border:1px solid #30363d;border-radius:16px;padding:18px;margin-bottom:14px;">'+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">'+'<div style="font-weight:700;font-size:.95rem">#'+o.id+'</div>'+'<div style="background:linear-gradient(135deg,#00c896,#00a878);color:#0d1117;font-size:.7rem;padding:4px 12px;border-radius:20px;font-weight:700">✅ Confirmed</div>'+'</div>'+'<div style="font-size:.83rem;margin-bottom:4px">💰 <strong>'+o.total+'</strong> | 💳 '+o.payment+'</div>'+'<div style="font-size:.83rem;margin-bottom:4px;color:#00c896;font-weight:600">🚚 Expected by '+o.delivery+'</div>'+'<div style="font-size:.76rem;color:#8b949e;margin-bottom:10px">📅 '+o.date+'</div>'+'<div style="border-top:1px solid #30363d;padding-top:8px">'+items+'</div>'+'</div>';
  }).join('');
}
 
/* ── SOUND & CONFETTI ── */
function playSound(){
  try{
    var ctx=new(window.AudioContext||window.webkitAudioContext)();
    [523,659,784,1047,1319].forEach(function(f,i){
      var o=ctx.createOscillator(),g=ctx.createGain();
      o.connect(g);g.connect(ctx.destination);o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0,ctx.currentTime+i*.15);
      g.gain.linearRampToValueAtTime(.28,ctx.currentTime+i*.15+.05);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.15+.45);
      o.start(ctx.currentTime+i*.15);o.stop(ctx.currentTime+i*.15+.5);
    });
  }catch(e){}
}
function launchConfetti(){
  var colors=['#00c896','#ff6b35','#2563eb','#ffd60a','#bf5af2','#ff4560','#30d158'];
  var d=document.createElement('div');d.className='cnf';document.body.appendChild(d);
  for(var i=0;i<90;i++){
    var s=document.createElement('span');
    s.style.cssText='left:'+Math.random()*100+'%;background:'+colors[i%7]+';width:'+(6+Math.random()*6).toFixed(0)+'px;height:'+(6+Math.random()*6).toFixed(0)+'px;border-radius:'+(Math.random()>.5?'50%':'2px')+';animation-duration:'+(1.4+Math.random()*2.2).toFixed(2)+'s;animation-delay:'+(Math.random()*1.5).toFixed(2)+'s;';
    d.appendChild(s);
  }
  setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},7000);
}
 
/* ── SIDEBAR ── */
function openSB(){D('sidebar').classList.add('on');D('sb-ov').classList.add('on');}
function closeSB(){D('sidebar').classList.remove('on');D('sb-ov').classList.remove('on');}
 
/* ── FEEDBACK / GLOBAL REVIEWS ── */
function setGS(n){
  S.gStar=n;
  document.querySelectorAll('.gs').forEach(function(s,i){s.classList.toggle('on',i<n);});
}
function submitGR(){
  var txt=D('gr-ta').value.trim();hideAlert('gr-err');hideAlert('gr-ok');
  if(!S.gStar){showAlert('gr-err','err','Please select a star rating.');return;}
  if(txt.length<10){showAlert('gr-err','err','Write at least 10 characters.');return;}
  S.grvs.unshift({nm:S.cu?S.cu.name:'Anonymous',sh:S.cu?S.cu.shop:'',r:S.gStar,t:txt,d:new Date().toLocaleDateString()});
  D('gr-ta').value='';S.gStar=0;
  document.querySelectorAll('.gs').forEach(function(s){s.classList.remove('on');});
  showAlert('gr-ok','ok','✅ Review submitted!');renderGRvs();
}
function renderGRvs(){
  var all=S.grvs.concat(DEF_GRV);
  var st=['','⭐','⭐⭐','⭐⭐⭐','⭐⭐⭐⭐','⭐⭐⭐⭐⭐'];
  var el=D('gr-list');if(!el)return;
  el.innerHTML=all.map(function(r){return'<div class="rv-card"><div class="rv-card-stars">'+st[r.r]+'</div><div class="rv-card-txt">"'+r.t+'"</div><div class="rv-card-auth"><div class="rv-av">'+r.nm[0]+'</div><div><div class="rv-nm">'+r.nm+'</div><div class="rv-sh">'+(r.sh||'Shop Owner')+' · '+r.d+'</div></div></div></div>';}).join('');
}
 
/* ── INIT ── */
go('pg-login');
