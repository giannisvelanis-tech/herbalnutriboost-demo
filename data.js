// Κατάλογος από τα screenshots του myherbalife.com που έστειλε η Αδαμαντία στο Viber, 2/12/2026.
// Κατηγορίες και σειρά όπως στο site της Herbalife· τιμή = «Τιμή Λιανικής» του myherbalife.com. Φωτογραφίες κομμένες από τα ίδια screenshots.
const CATS=[{"slug": "rofimata", "name": "Πρωτεϊνούχα Ροφήματα"}, {"slug": "snacks", "name": "Σνακ Πρωτεΐνης"}, {"slug": "votana", "name": "Ροφήματα Βοτάνων"}, {"slug": "aloi", "name": "Χυμοί Αλόης"}, {"slug": "athlitiki", "name": "Αθλητική Σειρά"}, {"slug": "ines", "name": "Εδώδιμες Ίνες"}, {"slug": "simpliromata", "name": "Συμπληρώματα Διατροφής"}, {"slug": "hlskin", "name": "Σειρά HL/Skin"}, {"slug": "skin", "name": "Σειρά Herbalife SKIN"}, {"slug": "herbalaloe", "name": "Σειρά Herbal Aloe"}, {"slug": "dokimastiko", "name": "Δοκιμαστικό Πακέτο"}];
const PRODUCTS=[
{
"id": "244K",
"sku": "244K",
"name": "Formula 1 Limited Edition Σοκολάτα - Πορτοκάλι 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/244K.jpg"
},
{
"id": "611K",
"sku": "611K",
"name": "Formula 1 Θρεπτικό πρωτεϊνούχο ρόφημα Dubai style chocolate flavor 500 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/611K.jpg"
},
{
"id": "336K",
"sku": "336K",
"name": "Πρωτεϊνούχο Ρόφημα Limited Edition Salted Caramel 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/336K.jpg",
"oos": true
},
{
"id": "4466",
"sku": "4466",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 Vanilla Crème 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4466.jpg"
},
{
"id": "048K",
"sku": "048K",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Vanilla Crème 780 g",
"price": 58.85,
"cat": "rofimata",
"img": "img/hl/048K.jpg"
},
{
"id": "4468",
"sku": "4468",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Smooth Chocolate 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4468.jpg"
},
{
"id": "4463",
"sku": "4463",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Strawberry Delight 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4463.jpg"
},
{
"id": "4462",
"sku": "4462",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Banana Cream 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4462.jpg"
},
{
"id": "4467",
"sku": "4467",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Cookie Crunch 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4467.jpg"
},
{
"id": "4465",
"sku": "4465",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Café Latte 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4465.jpg"
},
{
"id": "4469",
"sku": "4469",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 Free From – Γεύση Raspberry & White Chocolate 550 g",
"price": 43.07,
"cat": "rofimata",
"img": "img/hl/4469.jpg"
},
{
"id": "053K",
"sku": "053K",
"name": "Πρωτεϊνούχο Ρόφημα Formula 1 – Γεύση Vanilla Crème, 7 φακελάκια",
"price": 17.95,
"cat": "rofimata",
"img": "img/hl/053K.jpg"
},
{
"id": "2600",
"sku": "2600",
"name": "Πρωτεϊνούχο Ρόφημα (PDM) – Γεύση Βανίλια 588 g",
"price": 51.21,
"cat": "rofimata",
"img": "img/hl/2600.jpg"
},
{
"id": "172K",
"sku": "172K",
"name": "Vegan Πρωτεϊνούχο Ρόφημα Βανίλια 560 g",
"price": 48.76,
"cat": "rofimata",
"img": "img/hl/172K.jpg"
},
{
"id": "441K",
"sku": "441K",
"name": "Vegan Πρωτεϊνούχο Ρόφημα με Γεύση Βανίλια, 7 ατομικά φακελάκια ανά κουτί",
"price": 21.34,
"cat": "rofimata",
"img": "img/hl/441K.jpg"
},
{
"id": "4473",
"sku": "4473",
"name": "Formula 1 Express Bars – Cranberry & White Chocolate, 7 τεμάχια",
"price": 26.21,
"cat": "snacks",
"img": "img/hl/4473.jpg"
},
{
"id": "4472",
"sku": "4472",
"name": "Formula 1 Express Μπάρες – Γεύση Μαύρη Σοκολάτα, 7 μπάρες",
"price": 26.21,
"cat": "snacks",
"img": "img/hl/4472.jpg"
},
{
"id": "150K",
"sku": "150K",
"name": "H24 Achieve Protein Bars – Μαύρη Σοκολάτα, 6 τεμάχια",
"price": 19.73,
"cat": "snacks",
"img": "img/hl/150K.jpg"
},
{
"id": "3968",
"sku": "3968",
"name": "Μπάρες Πρωτεΐνης – Γεύση Βανίλια Αμύγδαλο",
"price": 25.62,
"cat": "snacks",
"img": "img/hl/3968.jpg"
},
{
"id": "3976",
"sku": "3976",
"name": "Μπάρες Πρωτεΐνης – Γεύση Λεμόνι",
"price": 25.62,
"cat": "snacks",
"img": "img/hl/3976.jpg"
},
{
"id": "012K",
"sku": "012K",
"name": "High Protein Iced Coffee – Γεύση Latte Macchiato 308 g",
"price": 58.49,
"cat": "snacks",
"img": "img/hl/012K.jpg"
},
{
"id": "141K",
"sku": "141K",
"name": "Protein Chips με γεύση Barbecue, 10 πακέτα",
"price": 25.08,
"cat": "snacks",
"img": "img/hl/141K.jpg"
},
{
"id": "142K",
"sku": "142K",
"name": "Protein Chips με γεύση Sour Cream και Κρεμμύδι, 10 πακέτα",
"price": 25.08,
"cat": "snacks",
"img": "img/hl/142K.jpg"
},
{
"id": "330K",
"sku": "330K",
"name": "Στιγμιαίο Ρόφημα Βοτάνων Χωρίς Πρόσθετη Ζάχαρη, γεύση mango dragon fruit 102 g",
"price": 53.46,
"cat": "votana",
"img": "img/hl/330K.jpg",
"oos": true
},
{
"id": "166K",
"sku": "166K",
"name": "Στιγμιαίο Ρόφημα Βοτάνων Χωρίς Πρόσθετη Ζάχαρη, Κλασική 102 g",
"price": 53.46,
"cat": "votana",
"img": "img/hl/166K.jpg"
},
{
"id": "165K",
"sku": "165K",
"name": "Στιγμιαίο Ρόφημα Βοτάνων Χωρίς Πρόσθετη Ζάχαρη, Κλασική 51 g",
"price": 31.47,
"cat": "votana",
"img": "img/hl/165K.jpg"
},
{
"id": "167K",
"sku": "167K",
"name": "Στιγμιαίο Ρόφημα Βοτάνων Χωρίς Πρόσθετη Ζάχαρη, Λεμόνι 51 g",
"price": 31.47,
"cat": "votana",
"img": "img/hl/167K.jpg"
},
{
"id": "168K",
"sku": "168K",
"name": "Στιγμιαίο Ρόφημα Βοτάνων Χωρίς Πρόσθετη Ζάχαρη, Βατόμουρο 51 g",
"price": 31.47,
"cat": "votana",
"img": "img/hl/168K.jpg"
},
{
"id": "169K",
"sku": "169K",
"name": "Στιγμιαίο Ρόφημα Βοτάνων Χωρίς Πρόσθετη Ζάχαρη, Ροδάκινο 51 g",
"price": 31.47,
"cat": "votana",
"img": "img/hl/169K.jpg"
},
{
"id": "1188",
"sku": "1188",
"name": "Συμπυκνωμένος Χυμός Αλόης με γεύση Μάνγκο 1,892 L",
"price": 151.38,
"cat": "aloi",
"img": "img/hl/1188.jpg"
},
{
"id": "0006",
"sku": "0006",
"name": "Συμπυκνωμένος Χυμός Αλόης – Κλασική Γεύση 473 ml",
"price": 41.85,
"cat": "aloi",
"img": "img/hl/0006.jpg"
},
{
"id": "1065",
"sku": "1065",
"name": "Συμπυκνωμένος Χυμός Αλόης με γεύση Μάνγκο 473 ml",
"price": 41.85,
"cat": "aloi",
"img": "img/hl/1065.jpg"
},
{
"id": "486K",
"sku": "486K",
"name": "H24 Rebuild Strength, 7 φακελάκια",
"price": 26.6,
"cat": "athlitiki",
"img": "img/hl/486K.jpg"
},
{
"id": "488K",
"sku": "488K",
"name": "Herbalife24® Creatine+",
"price": 29.12,
"cat": "athlitiki",
"img": "img/hl/488K.jpg"
},
{
"id": "402K",
"sku": "402K",
"name": "Herbalife24® Prolong Gel Φράουλα, 10 πακέτα",
"price": 23.46,
"cat": "athlitiki",
"img": "img/hl/402K.jpg"
},
{
"id": "403K",
"sku": "403K",
"name": "Herbalife24® Rebuild Strength Σοκολάτα 1000 g",
"price": 60.8,
"cat": "athlitiki",
"img": "img/hl/403K.jpg"
},
{
"id": "1433",
"sku": "1433",
"name": "Herbalife24® Hydrate – Ποτό Ηλεκτρολυτών με Γεύση Πορτοκάλι",
"price": 38.05,
"cat": "athlitiki",
"img": "img/hl/1433.jpg"
},
{
"id": "1466",
"sku": "1466",
"name": "Herbalife24® CR7 Drive – Αθλητικό Ρόφημα με Γεύση Acai Berry",
"price": 23.26,
"cat": "athlitiki",
"img": "img/hl/1466.jpg"
},
{
"id": "3152",
"sku": "3152",
"name": "Lift Off® – Αναβράζον Ενεργειακό Ποτό με Γεύση Λεμόνι",
"price": 34.25,
"cat": "athlitiki",
"img": "img/hl/3152.jpg"
},
{
"id": "0267",
"sku": "0267",
"name": "Beta heart® – Βήτα-Γλυκάνες Βρώμης",
"price": 43.93,
"cat": "ines",
"img": "img/hl/0267.jpg"
},
{
"id": "2554",
"sku": "2554",
"name": "Βρώμη, Μήλο & Εδώδιμες Ίνες",
"price": 35.81,
"cat": "ines",
"img": "img/hl/2554.jpg"
},
{
"id": "201K",
"sku": "201K",
"name": "Fibre Concentrate Γεύση Sweet Orange & Goji Berry 500 ml",
"price": 56.07,
"cat": "ines",
"img": "img/hl/201K.jpg",
"oos": true
},
{
"id": "236K",
"sku": "236K",
"name": "Phyto Complete – 60 Κάψουλες",
"price": 64.42,
"cat": "simpliromata",
"img": "img/hl/236K.jpg"
},
{
"id": "282K",
"sku": "282K",
"name": "Night Mode Χαμομήλι και Ροδάκινο 180 g",
"price": 50.28,
"cat": "simpliromata",
"img": "img/hl/282K.jpg"
},
{
"id": "233K",
"sku": "233K",
"name": "Immune Booster Sucralose Free Γεύση Μούρο – 21 φακελάκια",
"price": 35.17,
"cat": "simpliromata",
"img": "img/hl/233K.jpg"
},
{
"id": "173K",
"sku": "173K",
"name": "Microbiotic Max Βανίλια",
"price": 43.33,
"cat": "simpliromata",
"img": "img/hl/173K.jpg"
},
{
"id": "0043",
"sku": "0043",
"name": "Herbalifeline® Max Omega-3 – Συμπλήρωμα Διατροφής με Ωμέγα-3",
"price": 35.7,
"cat": "simpliromata",
"img": "img/hl/0043.jpg"
},
{
"id": "1800",
"sku": "1800",
"name": "Formula 2 Σύμπλεγμα Βιταμινών & Μετάλλων για Άνδρες",
"price": 26.08,
"cat": "simpliromata",
"img": "img/hl/1800.jpg"
},
{
"id": "1819",
"sku": "1819",
"name": "Formula 2 Σύμπλεγμα Βιταμινών & Μετάλλων για Γυναίκες",
"price": 26.08,
"cat": "simpliromata",
"img": "img/hl/1819.jpg"
},
{
"id": "0242",
"sku": "0242",
"name": "Formula 3 Εξατομικευμένες Πρωτεΐνες σε Σκόνη",
"price": 43.04,
"cat": "simpliromata",
"img": "img/hl/0242.jpg"
},
{
"id": "0020",
"sku": "0020",
"name": "Xtra-Cal® – Συμπλήρωμα Διατροφής Ασβεστίου, 90 Κάψουλες",
"price": 18.2,
"cat": "simpliromata",
"img": "img/hl/0020.jpg"
},
{
"id": "076K",
"sku": "076K",
"name": "Collagen SKIN Booster",
"price": 57.32,
"cat": "simpliromata",
"img": "img/hl/076K.jpg"
},
{
"id": "538K",
"sku": "538K",
"name": "HL/Skin Κρέμα Ημέρας για Λάμψη SPF 30 50 ml",
"price": 51.41,
"cat": "hlskin",
"img": "img/hl/538K.jpg"
},
{
"id": "508K",
"sku": "508K",
"name": "HL/Skin Ορός με 10% Νιασιναμίδη 30 ml",
"price": 46.27,
"cat": "hlskin",
"img": "img/hl/508K.jpg"
},
{
"id": "511K",
"sku": "511K",
"name": "HL/Skin Αναζωογονητικό Τζελ Καθαρισμού 147 ml",
"price": 31.11,
"cat": "hlskin",
"img": "img/hl/511K.jpg"
},
{
"id": "513K",
"sku": "513K",
"name": "HL/Skin Κρέμα Εντατικής Σύσφιξης 50 ml",
"price": 51.41,
"cat": "hlskin",
"img": "img/hl/513K.jpg"
},
{
"id": "514K",
"sku": "514K",
"name": "HL/Skin Θρεπτική Λοσιόν Χεριών & Σώματος 147 ml",
"price": 23.25,
"cat": "hlskin",
"img": "img/hl/514K.jpg"
},
{
"id": "515K",
"sku": "515K",
"name": "HL/Skin Θρεπτική Κρέμα Ματιών 15 ml",
"price": 39.07,
"cat": "hlskin",
"img": "img/hl/515K.jpg"
},
{
"id": "539K",
"sku": "539K",
"name": "HL/Skin Αναζωογονητική Κρέμα Νύχτας 50 ml",
"price": 51.41,
"cat": "hlskin",
"img": "img/hl/539K.jpg"
},
{
"id": "0773",
"sku": "0773",
"name": "Herbalife SKIN Μάσκα Καθαρισμού με Άργιλο & Μέντα 120 ml",
"price": 20.73,
"cat": "skin",
"img": "img/hl/0773.jpg"
},
{
"id": "0830",
"sku": "0830",
"name": "Herbalife SKIN Ενυδατική Κρέμα Ημέρας για Λάμψη 50 ml",
"price": 47.7,
"cat": "skin",
"img": "img/hl/0830.jpg",
"oos": true
},
{
"id": "2561",
"sku": "2561",
"name": "Herbal Aloe Αφρόλουτρο Χεριών & Σώματος 250 ml",
"price": 14.34,
"cat": "herbalaloe",
"img": "img/hl/2561.jpg"
},
{
"id": "2562",
"sku": "2562",
"name": "Herbal Aloe Καταπραϋντικό Τζελ 200 ml",
"price": 13.29,
"cat": "herbalaloe",
"img": "img/hl/2562.jpg"
},
{
"id": "2564",
"sku": "2564",
"name": "Herbal Aloe Δυναμωτικό Σαμπουάν 250 ml",
"price": 14.16,
"cat": "herbalaloe",
"img": "img/hl/2564.jpg"
},
{
"id": "2565",
"sku": "2565",
"name": "Herbal Aloe Δυναμωτικό Conditioner 250 ml",
"price": 14.16,
"cat": "herbalaloe",
"img": "img/hl/2565.jpg"
},
{
"id": "0M28",
"sku": "0M28",
"name": "Δοκιμαστικό Πακέτο",
"price": 11.65,
"cat": "dokimastiko",
"img": "img/hl/OM28.jpg"
}
];
