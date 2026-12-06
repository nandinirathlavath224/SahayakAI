
import React, { useEffect, useRef, useState } from "react";
import "./DocumentChecklist.css";
import html2pdf from "html2pdf.js";

const schemeNameTranslations = {
  "1": { Telugu: "తెలంగాణ పోస్ట్ మెట్రిక్ స్కాలర్‌షిప్‌లు", Hindi: "तेलंगाना पोस्ट मैट्रिक छात्रवृत्तियाँ" },
  "2": { Telugu: "ప్రధానమంత్రి జన్ ధన్ యోజన", Hindi: "प्रधानमंत्री जन धन योजना" },
  "3": { Telugu: "పీఎం స్వనిధి", Hindi: "पीएम स्वनिधि" },
  "4": { Telugu: "పీఎం కిసాన్", Hindi: "पीएम किसान" },
  "5": { Telugu: "అటల్ పెన్షన్ యోజన", Hindi: "अटल पेंशन योजना" },
  "6": { Telugu: "ప్రధానమంత్రి ముద్ర యోజన", Hindi: "प्रधानमंत्री मुद्रा योजना" },
  "7": { Telugu: "ప్రధానమంత్రి పంటల బీమా యోజన", Hindi: "प्रधानमंत्री फसल बीमा योजना" },
  "8": { Telugu: "ఆయుష్మాన్ భారత్ పీఎం-జేఏవై", Hindi: "आयुष्मान भारत पीएम-जेएवाई" },
  "9": { Telugu: "ప్రధానమంత్రి ఉజ్వల యోజన", Hindi: "प्रधानमंत्री उज्ज्वला योजना" },
  "10": { Telugu: "పీఎం విశ్వకర్మ", Hindi: "पीएम विश्वकर्मा" },
  "11": { Telugu: "ప్రధానమంత్రి ఆవాస్ యోజన - గ్రామీణ్", Hindi: "प्रधानमंत्री आवास योजना - ग्रामीण" },
  "12": { Telugu: "కళ్యాణ లక్ష్మి", Hindi: "कल्याण लक्ष्मी" },
  "13": { Telugu: "షాదీ ముబారక్", Hindi: "शादी मुबारक" },
  "14": { Telugu: "రైతు భరోసా", Hindi: "రైతు भरोसा" },
  "15": { Telugu: "ఇందిరమ్మ ఆత్మీయ భరోసా", Hindi: "इंदिरम्मा आत्मीय भरोसा" },
  "16": { Telugu: "మహాలక్ష్మి పథకం", Hindi: "महालक्ष्मी योजना" },
  "17": { Telugu: "తెలంగాణ ప్రీ మెట్రిక్ స్కాలర్‌షిప్‌లు", Hindi: "तेलंगाना प्री मैट्रिक छात्रवृत्तियाँ" },
  "18": { Telugu: "ఇందిరమ్మ ఇళ్లు", Hindi: "इंदिरम्मा इंदलु" },
  "19": { Telugu: "గృహ జ్యోతి", Hindi: "गृह ज्योति" },
  "20": { Telugu: "ఆసరా పెన్షన్", Hindi: "आसरा पेंशन" },
  "21": { Telugu: "చేయూత", Hindi: "चेयुथा" },
  "22": { Telugu: "పీఎం పోషణ్", Hindi: "पीएम पोषण" },
  "23": { Telugu: "ప్రధానమంత్రి కృషి సించాయి యోజన", Hindi: "प्रधानमंत्री कृषि सिंचाई योजना" },
  "24": { Telugu: "ప్రధానమంత్రి మత్స్య సంపద యోజన", Hindi: "प्रधानमंत्री मत्स्य संपदा योजना" },
  "25": { Telugu: "ప్రధానమంత్రి సురక్ష బీమా యోజన", Hindi: "प्रधानमंत्री सुरक्षा बीमा योजना" },
  "26": { Telugu: "ప్రధానమంత్రి శ్రమ యోగి మాన్-ధన్", Hindi: "प्रधानमंत्री श्रम योगी मान-धन" },
  "27": { Telugu: "ప్రధానమంత్రి గ్రామ సడక్ యోజన", Hindi: "प्रधानमंत्री ग्राम सड़क योजना" },
  "28": { Telugu: "ప్రధానమంత్రి ఉపాధి కల్పన కార్యక్రమం", Hindi: "प्रधानमंत्री रोजगार सृजन कार्यक्रम" },
  "29": { Telugu: "ప్రధానమంత్రి జీవన్ జ్యోతి బీమా యోజన", Hindi: "प्रधानमंत्री जीवन ज्योति बीमा योजना" },
  "30": { Telugu: "ప్రధానమంత్రి మాతృ వందన యోజన", Hindi: "प्रधानमंत्री मातृ वंदना योजना" },
  "31": { Telugu: "దీన్ దయాళ్ అంత్యోదయ యోజన - జాతీయ గ్రామీణ జీవనోపాధి మిషన్", Hindi: "दीनदयाल अंत्योदय योजना - राष्ट्रीय ग्रामीण आजीविका मिशन" },
  "32": { Telugu: "తెలంగాణ విద్యార్థుల ఆర్థిక సహాయం (FAST)", Hindi: "तेलंगाना विद्यार्थियों के लिए वित्तीय सहायता (FAST)" },
  "33": { Telugu: "మహాత్మా జ్యోతిబా ఫూలే బీసీ ఓవర్సీస్ విద్యా నిధి", Hindi: "महात्मा ज्योतिबा फुले बीसी ओवरसीज विद्या निधि" },
  "34": { Telugu: "ఎస్సీ భూమి కొనుగోలు పథకం", Hindi: "एससी भूमि खरीद योजना" },
  "35": { Telugu: "రైతు బీమా", Hindi: "रైతు बीमा" },
  "36": { Telugu: "అంబేద్కర్ ఓవర్సీస్ విద్యా నిధి", Hindi: "अंबेडकर ओवरसीज विद्या निधि" },
  "37": { Telugu: "ఆరోగ్య లక్ష్మి", Hindi: "आरोग्य लक्ष्मी" },
  "38": { Telugu: "మైనారిటీల ముఖ్యమంత్రి ఓవర్సీస్ స్కాలర్‌షిప్ పథకం", Hindi: "अल्पसंख्यकों के लिए मुख्यमंत्री ओवरसीज छात्रवृत्ति योजना" },
  "39": { Telugu: "కేసీఆర్ కిట్ పథకం", Hindi: "केसीआर किट योजना" },
  "40": { Telugu: "రాజీవ్ యువ వికాసం", Hindi: "राजीव युवा विकासम" }
};

// Exact document translations.
// English text is retained as the dictionary key.
const documentTranslations = {
  "Recent passport-size photograph (mandatory)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (తప్పనిసరి)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (अनिवार्य)"
  },
  "Aadhaar number or Aadhaar card (mandatory for identification)": {
    Telugu: "ఆధార్ నంబర్ లేదా ఆధార్ కార్డు (గుర్తింపు కోసం తప్పనిసరి)",
    Hindi: "आधार नंबर या आधार कार्ड (पहचान के लिए अनिवार्य)"
  },
  "Bank or post office savings account number and IFSC code (mandatory)": {
    Telugu: "బ్యాంక్ లేదా పోస్టాఫీస్ పొదుపు ఖాతా నంబర్ మరియు IFSC కోడ్ (తప్పనిసరి)",
    Hindi: "बैंक या डाकघर बचत खाते का नंबर और IFSC कोड (अनिवार्य)"
  },
  "Age proof certificate (mandatory where applicable; birth certificate, electoral roll or Aadhaar may be accepted)": {
    Telugu: "వయస్సు ధృవీకరణ పత్రం (వర్తించే సందర్భాల్లో తప్పనిసరి; జనన ధృవీకరణ పత్రం, ఓటర్ల జాబితా లేదా ఆధార్ ఆమోదించవచ్చు)",
    Hindi: "आयु प्रमाण पत्र (जहाँ लागू हो वहाँ अनिवार्य; जन्म प्रमाण पत्र, मतदाता सूची या आधार स्वीकार किए जा सकते हैं)"
  },
  "Husband's death certificate (conditional: for widow pension applicants)": {
    Telugu: "భర్త మరణ ధృవీకరణ పత్రం (వితంతు పెన్షన్ దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "पति का मृत्यु प्रमाण पत्र (केवल विधवा पेंशन आवेदकों के लिए लागू)"
  },
  "SADAREM disability certificate (conditional: for applicants with disabilities; minimum 40%, or 51% for hearing impairment under the cited guidelines)": {
    Telugu: "సదరెం వైకల్య ధృవీకరణ పత్రం (వైకల్యం ఉన్న దరఖాస్తుదారులకు మాత్రమే; సూచించిన మార్గదర్శకాల ప్రకారం కనీసం 40%, వినికిడి వైకల్యానికి 51%)",
    Hindi: "सदारेम दिव्यांगता प्रमाण पत्र (दिव्यांग आवेदकों के लिए; उल्लिखित दिशानिर्देशों के अनुसार न्यूनतम 40%, सुनने की अक्षमता के लिए 51%)"
  },
  "Medical certificate from the concerned hospital (conditional: for applicants under the HIV-AIDS pension category)": {
    Telugu: "సంబంధిత ఆసుపత్రి నుండి వైద్య ధృవీకరణ పత్రం (HIV-AIDS పెన్షన్ కేటగిరీ దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "संबंधित अस्पताल से चिकित्सा प्रमाण पत्र (केवल HIV-AIDS पेंशन श्रेणी के आवेदकों के लिए लागू)"
  },
  "Toddy Tappers Cooperative Society membership proof (conditional: for toddy tapper applicants)": {
    Telugu: "కల్లుగీత కార్మికుల సహకార సంఘం సభ్యత్వ రుజువు (కల్లుగీత కార్మికుల దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "ताड़ी निकालने वाले श्रमिकों की सहकारी समिति की सदस्यता का प्रमाण (केवल संबंधित आवेदकों के लिए लागू)"
  },
  "Weaver occupation or membership proof (conditional: for weaver applicants)": {
    Telugu: "చేనేత వృత్తి లేదా సభ్యత్వ ధృవీకరణ పత్రం (నేత కార్మికుల దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "बुनकर व्यवसाय या सदस्यता का प्रमाण (केवल बुनकर आवेदकों के लिए लागू)"
  },

  // Gruha Jyothi
  "Aadhaar card or Aadhaar enrolment identification slip (mandatory for identity verification)": {
    Telugu: "ఆధార్ కార్డు లేదా ఆధార్ నమోదు గుర్తింపు స్లిప్ (గుర్తింపు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "आधार कार्ड या आधार नामांकन पहचान पर्ची (पहचान सत्यापन के लिए अनिवार्य)"
  },
  "Valid Food Security Card or White Ration Card (mandatory)": {
    Telugu: "చెల్లుబాటు అయ్యే ఆహార భద్రత కార్డు లేదా తెల్ల రేషన్ కార్డు (తప్పనిసరి)",
    Hindi: "वैध खाद्य सुरक्षा कार्ड या सफेद राशन कार्ड (अनिवार्य)"
  },
  "Latest domestic electricity bill showing the service connection number (required for connection identification)": {
    Telugu: "సర్వీస్ కనెక్షన్ నంబర్ చూపించే తాజా గృహ విద్యుత్ బిల్లు (కనెక్షన్ గుర్తింపు కోసం అవసరం)",
    Hindi: "सेवा कनेक्शन नंबर दर्शाने वाला नवीनतम घरेलू बिजली बिल (कनेक्शन की पहचान के लिए आवश्यक)"
  },
  "Praja Palana application acknowledgement or beneficiary registration details (for application verification)": {
    Telugu: "ప్రజా పాలన దరఖాస్తు రసీదు లేదా లబ్ధిదారుల నమోదు వివరాలు (దరఖాస్తు ధృవీకరణ కోసం)",
    Hindi: "प्रजा पालन आवेदन की पावती या लाभार्थी पंजीकरण विवरण (आवेदन सत्यापन के लिए)"
  },
  "Alternative government-issued photo identity proof (conditional: accepted with Aadhaar enrolment slip until Aadhaar is assigned, as permitted by the government notification)": {
    Telugu: "ప్రత్యామ్నాయ ప్రభుత్వ ఫోటో గుర్తింపు పత్రం (ఆధార్ నంబర్ కేటాయించే వరకు ఆధార్ నమోదు స్లిప్‌తో కలిపి ప్రభుత్వ ఉత్తర్వుల ప్రకారం అంగీకరించబడుతుంది)",
    Hindi: "वैकल्पिक सरकारी फोटो पहचान प्रमाण (आधार नंबर आवंटित होने तक सरकारी अधिसूचना के अनुसार आधार नामांकन पर्ची के साथ स्वीकार्य)"
  },
  "Mobile number (for application communication and verification, where required)": {
    Telugu: "మొబైల్ నంబర్ (అవసరమైనప్పుడు దరఖాస్తు సమాచారం మరియు ధృవీకరణ కోసం)",
    Hindi: "मोबाइल नंबर (जहाँ आवश्यक हो, आवेदन संबंधी संचार और सत्यापन के लिए)"
  },
    // PM-KISAN
  "Aadhaar number and identity verification details (prescribed alternative government-issued identity documents may apply in exceptional cases)": {
    Telugu: "ఆధార్ నంబర్ మరియు గుర్తింపు ధృవీకరణ వివరాలు (ప్రత్యేక పరిస్థితుల్లో సూచించిన ప్రత్యామ్నాయ ప్రభుత్వ గుర్తింపు పత్రాలు వర్తించవచ్చు)",
    Hindi: "आधार संख्या और पहचान सत्यापन संबंधी विवरण (विशेष परिस्थितियों में निर्धारित वैकल्पिक सरकारी पहचान दस्तावेज़ स्वीकार किए जा सकते हैं)"
  },

  "Bank account details (account number and IFSC code)": {
    Telugu: "బ్యాంక్ ఖాతా వివరాలు (ఖాతా నంబర్ మరియు IFSC కోడ్)",
    Hindi: "बैंक खाते का विवरण (खाता संख्या और IFSC कोड)"
  },

  "Land ownership records as maintained and verified by the State Government": {
    Telugu: "రాష్ట్ర ప్రభుత్వం నిర్వహించి ధృవీకరించిన భూమి యాజమాన్య రికార్డులు",
    Hindi: "राज्य सरकार द्वारा रखे और सत्यापित किए गए भूमि स्वामित्व अभिलेख"
  },

  "Self-declaration regarding scheme eligibility and applicable exclusion criteria": {
    Telugu: "పథక అర్హత మరియు వర్తించే అనర్హత ప్రమాణాలకు సంబంధించి స్వీయ ప్రకటన",
    Hindi: "योजना की पात्रता और लागू अपवर्जन मानदंडों के संबंध में स्व-घोषणा"
  },

  "Mobile number (recommended for receiving scheme-related updates; not mandatory according to the cited guidelines)": {
    Telugu: "మొబైల్ నంబర్ (పథకానికి సంబంధించిన సమాచారాన్ని పొందడానికి సూచించబడింది; పేర్కొన్న మార్గదర్శకాల ప్రకారం తప్పనిసరి కాదు)",
    Hindi: "मोबाइल नंबर (योजना संबंधी अपडेट प्राप्त करने के लिए अनुशंसित; उद्धृत दिशानिर्देशों के अनुसार अनिवार्य नहीं)"
  },
    // Scheme 1: Telangana Post Matric Scholarships

  "Aadhaar details": {
    Telugu: "ఆధార్ వివరాలు",
    Hindi: "आधार विवरण"
  },

  "caste certificate where applicable": {
    Telugu: "వర్తించే సందర్భాల్లో కుల ధృవీకరణ పత్రం",
    Hindi: "जहाँ लागू हो वहाँ जाति प्रमाण पत्र"
  },

  "income certificate": {
    Telugu: "ఆదాయ ధృవీకరణ పత్రం",
    Hindi: "आय प्रमाण पत्र"
  },

  "previous academic records": {
    Telugu: "గత విద్యా సంవత్సరాల విద్యా రికార్డులు",
    Hindi: "पिछले शैक्षणिक वर्षों के अभिलेख"
  },

  "bonafide certificate": {
    Telugu: "బోనఫైడ్ ధృవీకరణ పత్రం",
    Hindi: "बोनाफाइड प्रमाण पत्र"
  },

  "bank account details": {
    Telugu: "బ్యాంక్ ఖాతా వివరాలు",
    Hindi: "बैंक खाते का विवरण"
  },
    // Scheme 21: Cheyutha

  "Aadhaar card or Voter ID (identity proof)": {
    Telugu: "ఆధార్ కార్డు లేదా ఓటర్ ఐడీ (గుర్తింపు రుజువు)",
    Hindi: "आधार कार्ड या मतदाता पहचान पत्र (पहचान प्रमाण)"
  },

  "Ration card or Food Security Card": {
    Telugu: "రేషన్ కార్డు లేదా ఆహార భద్రత కార్డు",
    Hindi: "राशन कार्ड या खाद्य सुरक्षा कार्ड"
  },

  "Income certificate issued by the Revenue Department": {
    Telugu: "రెవెన్యూ శాఖ జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం",
    Hindi: "राजस्व विभाग द्वारा जारी आय प्रमाण पत्र"
  },

  "Age proof certificate": {
    Telugu: "వయస్సు ధృవీకరణ పత్రం",
    Hindi: "आयु प्रमाण पत्र"
  },

  "First page of bank passbook showing account details": {
    Telugu: "ఖాతా వివరాలు చూపించే బ్యాంక్ పాస్‌బుక్ మొదటి పేజీ",
    Hindi: "खाते का विवरण दर्शाने वाली बैंक पासबुक का पहला पृष्ठ"
  },

  "Completed pension application form": {
    Telugu: "పూర్తి చేసిన పెన్షన్ దరఖాస్తు ఫారం",
    Hindi: "भरा हुआ पेंशन आवेदन पत्र"
  },

  "Recent passport-size photograph": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो"
  },

  "Husband's death certificate (conditional: for widow applicants)": {
    Telugu: "భర్త మరణ ధృవీకరణ పత్రం (వితంతు దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "पति का मृत्यु प्रमाण पत्र (केवल विधवा आवेदकों के लिए लागू)"
  },

  "SADAREM or UDID disability certificate (conditional: for applicants with disabilities)": {
    Telugu: "సదరెం లేదా UDID వైకల్య ధృవీకరణ పత్రం (వైకల్యం ఉన్న దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "सदारेम या UDID दिव्यांगता प्रमाण पत्र (केवल दिव्यांग आवेदकों के लिए लागू)"
  },

  "Cooperative society membership proof (conditional: for toddy tappers)": {
    Telugu: "సహకార సంఘం సభ్యత్వ రుజువు (కల్లుగీత కార్మికులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "सहकारी समिति की सदस्यता का प्रमाण (केवल ताड़ी निकालने वाले श्रमिकों के लिए लागू)"
  },

  "Weaver membership or Textiles Department certificate (conditional: for weavers)": {
    Telugu: "నేత కార్మికుల సభ్యత్వం లేదా వస్త్రాల శాఖ ధృవీకరణ పత్రం (చేనేత కార్మికులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "बुनकर सदस्यता या वस्त्र विभाग का प्रमाण पत्र (केवल बुनकरों के लिए लागू)"
  },

  "Treatment certificate (conditional: for HIV, dialysis and filaria patients)": {
    Telugu: "చికిత్స ధృవీకరణ పత్రం (HIV, డయాలిసిస్ మరియు ఫైలేరియా రోగులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "उपचार प्रमाण पत्र (केवल HIV, डायलिसिस और फाइलेरिया के रोगियों के लिए लागू)"
  },

  "EPF registration proof (conditional: for beedi workers)": {
    Telugu: "EPF నమోదు రుజువు (బీడీ కార్మికులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "EPF पंजीकरण का प्रमाण (केवल बीड़ी श्रमिकों के लिए लागू)"
  },

  "Labour Department licence (conditional: for beedi contractors)": {
    Telugu: "కార్మిక శాఖ లైసెన్స్ (బీడీ కాంట్రాక్టర్లకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "श्रम विभाग का लाइसेंस (केवल बीड़ी ठेकेदारों के लिए लागू)"
  },

  "Tahsildar certificate (conditional: for single women applicants, where required)": {
    Telugu: "తహసీల్దార్ ధృవీకరణ పత్రం (అవసరమైన సందర్భాల్లో ఒంటరి మహిళా దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "तहसीलदार प्रमाण पत्र (जहाँ आवश्यक हो, केवल अकेली महिला आवेदकों के लिए लागू)"
  },
    // Scheme 37: Telangana Arogya Lakshmi

  "No universal beneficiary document-upload checklist is prescribed in the official Telangana Arogya Lakshmi programme guidelines": {
    Telugu: "తెలంగాణ ఆరోగ్య లక్ష్మి పథక అధికారిక మార్గదర్శకాల్లో లబ్ధిదారులందరికీ వర్తించే ఒకే విధమైన పత్రాల అప్‌లోడ్ జాబితా నిర్దేశించబడలేదు",
    Hindi: "तेलंगाना आरोग्य लक्ष्मी योजना के आधिकारिक दिशानिर्देशों में सभी लाभार्थियों के लिए एक समान दस्तावेज़ अपलोड सूची निर्धारित नहीं है"
  },

  "Mother and Child Protection (MCP) Card (issued to pregnant women and used for recording maternal health and nutrition services)": {
    Telugu: "తల్లి మరియు శిశు సంరక్షణ (MCP) కార్డు (గర్భిణీ మహిళలకు జారీ చేయబడుతుంది; తల్లి ఆరోగ్యం మరియు పోషకాహార సేవల వివరాలను నమోదు చేయడానికి ఉపయోగిస్తారు)",
    Hindi: "मातृ एवं शिशु सुरक्षा (MCP) कार्ड (गर्भवती महिलाओं को जारी किया जाता है और मातृ स्वास्थ्य तथा पोषण सेवाओं का रिकॉर्ड रखने के लिए उपयोग किया जाता है)"
  },

  "Pregnancy registration or antenatal care (ANC) details (used by health and Anganwadi workers for beneficiary identification and monitoring)": {
    Telugu: "గర్భధారణ నమోదు లేదా ప్రసవానికి ముందు సంరక్షణ (ANC) వివరాలు (లబ్ధిదారుల గుర్తింపు మరియు పర్యవేక్షణ కోసం ఆరోగ్య సిబ్బంది, అంగన్‌వాడీ కార్యకర్తలు ఉపయోగిస్తారు)",
    Hindi: "गर्भावस्था पंजीकरण या प्रसवपूर्व देखभाल (ANC) का विवरण (लाभार्थियों की पहचान और निगरानी के लिए स्वास्थ्य एवं आंगनवाड़ी कार्यकर्ताओं द्वारा उपयोग किया जाता है)"
  },

  "Childbirth and postnatal health details (recorded for lactating mothers and maternal-child health monitoring)": {
    Telugu: "ప్రసవం మరియు ప్రసవానంతర ఆరోగ్య వివరాలు (పాలిచ్చే తల్లుల వివరాలు మరియు తల్లి-శిశు ఆరోగ్య పర్యవేక్షణ కోసం నమోదు చేస్తారు)",
    Hindi: "प्रसव और प्रसवोत्तर स्वास्थ्य विवरण (स्तनपान कराने वाली माताओं और मातृ-शिशु स्वास्थ्य निगरानी के लिए दर्ज किया जाता है)"
  },

  "Aadhaar card or other identity details (may be requested for beneficiary identification; not established as a universal mandatory document in the programme guidelines)": {
    Telugu: "ఆధార్ కార్డు లేదా ఇతర గుర్తింపు వివరాలు (లబ్ధిదారుల గుర్తింపు కోసం అడగవచ్చు; పథక మార్గదర్శకాల్లో అందరికీ తప్పనిసరి పత్రంగా పేర్కొనబడలేదు)",
    Hindi: "आधार कार्ड या अन्य पहचान विवरण (लाभार्थी की पहचान के लिए माँगे जा सकते हैं; योजना के दिशानिर्देशों में इसे सभी के लिए अनिवार्य दस्तावेज़ निर्धारित नहीं किया गया है)"
  },

  "Local residence details (used by Anganwadi workers to identify beneficiaries within the centre's service area)": {
    Telugu: "స్థానిక నివాస వివరాలు (అంగన్‌వాడీ కేంద్రం పరిధిలోని లబ్ధిదారులను గుర్తించడానికి అంగన్‌వాడీ కార్యకర్తలు ఉపయోగిస్తారు)",
    Hindi: "स्थानीय निवास विवरण (आंगनवाड़ी केंद्र के सेवा क्षेत्र में लाभार्थियों की पहचान के लिए आंगनवाड़ी कार्यकर्ताओं द्वारा उपयोग किया जाता है)"
  },

  "Additional health or identity records (only if requested by the concerned Anganwadi Worker or department for verification)": {
    Telugu: "అదనపు ఆరోగ్య లేదా గుర్తింపు రికార్డులు (ధృవీకరణ కోసం సంబంధిత అంగన్‌వాడీ కార్యకర్త లేదా శాఖ కోరినప్పుడు మాత్రమే)",
    Hindi: "अतिरिक्त स्वास्थ्य या पहचान संबंधी अभिलेख (सत्यापन के लिए संबंधित आंगनवाड़ी कार्यकर्ता या विभाग द्वारा माँगे जाने पर ही)"
  },
    // Scheme 36: Ambedkar Overseas Vidya Nidhi

  "Student's Aadhaar card or Aadhaar number (mandatory for identity verification)": {
    Telugu: "విద్యార్థి ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (గుర్తింపు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "विद्यार्थी का आधार कार्ड या आधार नंबर (पहचान सत्यापन के लिए अनिवार्य)"
  },

  "Scheduled Caste (SC) caste certificate issued by MeeSeva or the competent authority (mandatory for category verification)": {
    Telugu: "మీసేవ లేదా సంబంధిత అధికారి జారీ చేసిన షెడ్యూల్డ్ కులాల (SC) కుల ధృవీకరణ పత్రం (కుల వర్గం నిర్ధారణ కోసం తప్పనిసరి)",
    Hindi: "मीसेवा या सक्षम प्राधिकारी द्वारा जारी अनुसूचित जाति (SC) प्रमाण पत्र (श्रेणी सत्यापन के लिए अनिवार्य)"
  },

  "Income certificate issued through MeeSeva (mandatory: family income must satisfy the scheme limit)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (తప్పనిసరి: కుటుంబ ఆదాయం పథకం పరిమితికి అనుగుణంగా ఉండాలి)",
    Hindi: "मीसेवा के माध्यम से जारी आय प्रमाण पत्र (अनिवार्य: पारिवारिक आय योजना की निर्धारित सीमा के भीतर होनी चाहिए)"
  },

  "Telangana residence or nativity certificate (mandatory for State residency verification)": {
    Telugu: "తెలంగాణ నివాస లేదా స్థానికత ధృవీకరణ పత్రం (రాష్ట్ర నివాస నిర్ధారణ కోసం తప్పనిసరి)",
    Hindi: "तेलंगाना निवास या मूल निवास प्रमाण पत्र (राज्य का निवासी होने के सत्यापन के लिए अनिवार्य)"
  },

  "Student's date-of-birth proof or SSC certificate (for age and identity verification)": {
    Telugu: "విద్యార్థి జనన తేదీ రుజువు లేదా SSC ధృవీకరణ పత్రం (వయస్సు మరియు గుర్తింపు ధృవీకరణ కోసం)",
    Hindi: "विद्यार्थी की जन्मतिथि का प्रमाण या SSC प्रमाण पत्र (आयु और पहचान सत्यापन के लिए)"
  },

  "Student's recent passport-size photograph (mandatory for application)": {
    Telugu: "విద్యార్థి ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (దరఖాస్తు కోసం తప్పనిసరి)",
    Hindi: "विद्यार्थी की हाल ही में खींची गई पासपोर्ट आकार की फोटो (आवेदन के लिए अनिवार्य)"
  },

  "Bonafide certificate from the last educational institution attended (required by the official application form)": {
    Telugu: "చివరిగా చదివిన విద్యాసంస్థ నుండి బోనఫైడ్ ధృవీకరణ పత్రం (అధికారిక దరఖాస్తు ఫారంలో అవసరం)",
    Hindi: "अंतिम शिक्षण संस्थान द्वारा जारी बोनाफाइड प्रमाण पत्र (आधिकारिक आवेदन पत्र के अनुसार आवश्यक)"
  },

  "Ration card copy (required by the official application form, where applicable)": {
    Telugu: "రేషన్ కార్డు నకలు (వర్తించే సందర్భాల్లో అధికారిక దరఖాస్తు ఫారం ప్రకారం అవసరం)",
    Hindi: "राशन कार्ड की प्रति (जहाँ लागू हो, आधिकारिक आवेदन पत्र के अनुसार आवश्यक)"
  },

  "SSC certificate and Transfer Certificate (required by the official application form)": {
    Telugu: "SSC ధృవీకరణ పత్రం మరియు బదిలీ ధృవీకరణ పత్రం (అధికారిక దరఖాస్తు ఫారం ప్రకారం అవసరం)",
    Hindi: "SSC प्रमाण पत्र और स्थानांतरण प्रमाण पत्र (आधिकारिक आवेदन पत्र के अनुसार आवश्यक)"
  },

  "Marksheets of the last qualifying course, such as Graduation or Post-Graduation (mandatory for academic eligibility verification)": {
    Telugu: "చివరిగా అర్హత పొందిన కోర్సు మార్కుల మెమోలు, ఉదాహరణకు గ్రాడ్యుయేషన్ లేదా పోస్ట్ గ్రాడ్యుయేషన్ (విద్యా అర్హత ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "अंतिम योग्यता प्राप्त पाठ्यक्रम की अंकसूचियाँ, जैसे स्नातक या स्नातकोत्तर (शैक्षणिक पात्रता सत्यापन के लिए अनिवार्य)"
  },

  "Valid GRE or GMAT scorecard (as prescribed by the scheme guidelines)": {
    Telugu: "చెల్లుబాటు అయ్యే GRE లేదా GMAT స్కోర్‌కార్డు (పథక మార్గదర్శకాల ప్రకారం)",
    Hindi: "वैध GRE या GMAT स्कोरकार्ड (योजना के दिशानिर्देशों के अनुसार)"
  },

  "Valid TOEFL, IELTS or PTE scorecard (as prescribed by the scheme guidelines)": {
    Telugu: "చెల్లుబాటు అయ్యే TOEFL, IELTS లేదా PTE స్కోర్‌కార్డు (పథక మార్గదర్శకాల ప్రకారం)",
    Hindi: "वैध TOEFL, IELTS या PTE स्कोरकार्ड (योजना के दिशानिर्देशों के अनुसार)"
  },

  "Foreign university admission letter, Confirmation of Enrolment (COE) or I-20 document (mandatory for overseas admission verification)": {
    Telugu: "విదేశీ విశ్వవిద్యాలయ ప్రవేశ పత్రం, నమోదు నిర్ధారణ పత్రం (COE) లేదా I-20 పత్రం (విదేశీ ప్రవేశ ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "विदेशी विश्वविद्यालय का प्रवेश पत्र, नामांकन की पुष्टि (COE) या I-20 दस्तावेज़ (विदेशी प्रवेश सत्यापन के लिए अनिवार्य)"
  },

  "Valid passport copy (mandatory for overseas study)": {
    Telugu: "చెల్లుబాటు అయ్యే పాస్‌పోర్ట్ నకలు (విదేశాల్లో చదువుకోవడానికి తప్పనిసరి)",
    Hindi: "वैध पासपोर्ट की प्रति (विदेश में पढ़ाई के लिए अनिवार्य)"
  },

  "Appropriate student visa (mandatory under the scheme guidelines)": {
    Telugu: "సంబంధిత విద్యార్థి వీసా (పథక మార్గదర్శకాల ప్రకారం తప్పనిసరి)",
    Hindi: "उपयुक्त विद्यार्थी वीज़ा (योजना के दिशानिर्देशों के अनुसार अनिवार्य)"
  },

  "Nationalised bank passbook first-page copy showing account holder name, account number and IFSC (mandatory for scholarship payment details)": {
    Telugu: "ఖాతాదారుడి పేరు, ఖాతా నంబర్ మరియు IFSC చూపించే జాతీయ బ్యాంకు పాస్‌బుక్ మొదటి పేజీ నకలు (స్కాలర్‌షిప్ చెల్లింపుల వివరాల కోసం తప్పనిసరి)",
    Hindi: "खाताधारक का नाम, खाता संख्या और IFSC दर्शाने वाली राष्ट्रीयकृत बैंक पासबुक के पहले पृष्ठ की प्रति (छात्रवृत्ति भुगतान विवरण के लिए अनिवार्य)"
  },

  "ePASS registration ID and completed overseas scholarship application details (required for application identification)": {
    Telugu: "ePASS నమోదు ఐడీ మరియు పూర్తి చేసిన విదేశీ స్కాలర్‌షిప్ దరఖాస్తు వివరాలు (దరఖాస్తు గుర్తింపు కోసం అవసరం)",
    Hindi: "ePASS पंजीकरण आईडी और पूर्ण किए गए विदेशी छात्रवृत्ति आवेदन का विवरण (आवेदन की पहचान के लिए आवश्यक)"
  },

  "Latest income-tax assessment or tax return documents (where applicable for family income verification)": {
    Telugu: "తాజా ఆదాయపు పన్ను అంచనా లేదా పన్ను రిటర్న్ పత్రాలు (కుటుంబ ఆదాయ ధృవీకరణకు వర్తించే సందర్భాల్లో)",
    Hindi: "नवीनतम आयकर निर्धारण या कर रिटर्न दस्तावेज़ (जहाँ पारिवारिक आय सत्यापन के लिए लागू हों)"
  },

  "Additional certificates or documents requested by the District SC Development Officer during verification": {
    Telugu: "ధృవీకరణ సమయంలో జిల్లా SC అభివృద్ధి అధికారి కోరిన అదనపు ధృవీకరణ పత్రాలు లేదా పత్రాలు",
    Hindi: "सत्यापन के दौरान जिला SC विकास अधिकारी द्वारा माँगे गए अतिरिक्त प्रमाण पत्र या दस्तावेज़"
  },
    // Scheme 5: Atal Pension Yojana

  "Savings bank or post office savings account number and account details": {
    Telugu: "పొదుపు బ్యాంకు లేదా పోస్టాఫీస్ పొదుపు ఖాతా నంబర్ మరియు ఖాతా వివరాలు",
    Hindi: "बचत बैंक या डाकघर बचत खाते का नंबर और खाते का विवरण"
  },

  "Completed Atal Pension Yojana (APY) registration form": {
    Telugu: "పూర్తి చేసిన అటల్ పెన్షన్ యోజన (APY) నమోదు దరఖాస్తు ఫారం",
    Hindi: "भरा हुआ अटल पेंशन योजना (APY) पंजीकरण फॉर्म"
  },

  "Nominee name and relationship details (mandatory)": {
    Telugu: "నామినీ పేరు మరియు సంబంధ వివరాలు (తప్పనిసరి)",
    Hindi: "नामांकित व्यक्ति का नाम और संबंध का विवरण (अनिवार्य)"
  },

  "Spouse name and details (mandatory for married applicants)": {
    Telugu: "భార్య లేదా భర్త పేరు మరియు వివరాలు (వివాహిత దరఖాస్తుదారులకు తప్పనిసరి)",
    Hindi: "पति या पत्नी का नाम और विवरण (विवाहित आवेदकों के लिए अनिवार्य)"
  },

  "Aadhaar details (for identification and authentication as applicable)": {
    Telugu: "ఆధార్ వివరాలు (వర్తించే సందర్భాల్లో గుర్తింపు మరియు ధృవీకరణ కోసం)",
    Hindi: "आधार विवरण (जहाँ लागू हो, पहचान और प्रमाणीकरण के लिए)"
  },

  "Mobile number (optional, for scheme-related updates)": {
    Telugu: "మొబైల్ నంబర్ (ఐచ్ఛికం; పథకానికి సంబంధించిన సమాచారాన్ని పొందడానికి)",
    Hindi: "मोबाइल नंबर (वैकल्पिक; योजना संबंधी अपडेट प्राप्त करने के लिए)"
  },

  "Identity and KYC documents required by the enrolling bank or post office": {
    Telugu: "నమోదు చేసే బ్యాంకు లేదా పోస్టాఫీస్ కోరిన గుర్తింపు మరియు KYC పత్రాలు",
    Hindi: "पंजीकरण करने वाले बैंक या डाकघर द्वारा आवश्यक पहचान और KYC दस्तावेज़"
  },
    // Scheme 8: Ayushman Bharat PM-JAY

  "Aadhaar card (for identity verification and e-KYC where applicable)": {
    Telugu: "ఆధార్ కార్డు (వర్తించే సందర్భాల్లో గుర్తింపు ధృవీకరణ మరియు e-KYC కోసం)",
    Hindi: "आधार कार्ड (जहाँ लागू हो, पहचान सत्यापन और e-KYC के लिए)"
  },

  "Ration card or other recognised family identification document (where applicable)": {
    Telugu: "రేషన్ కార్డు లేదా గుర్తింపు పొందిన ఇతర కుటుంబ గుర్తింపు పత్రం (వర్తించే సందర్భాల్లో)",
    Hindi: "राशन कार्ड या अन्य मान्यता प्राप्त पारिवारिक पहचान दस्तावेज़ (जहाँ लागू हो)"
  },

  "Other government-issued photo identity proof (for non-Aadhaar verification where accepted)": {
    Telugu: "ప్రభుత్వం జారీ చేసిన ఇతర ఫోటో గుర్తింపు పత్రం (ఆధార్ కాకుండా ఇతర గుర్తింపు ధృవీకరణకు అనుమతించినప్పుడు)",
    Hindi: "सरकार द्वारा जारी अन्य फोटो पहचान प्रमाण (जहाँ आधार के अलावा अन्य पहचान सत्यापन स्वीकार किया जाता है)"
  },

  "Existing Ayushman Bharat PM-JAY card or e-card (if already issued)": {
    Telugu: "ఇప్పటికే జారీ చేసిన ఆయుష్మాన్ భారత్ PM-JAY కార్డు లేదా ఈ-కార్డు (ఉంటే)",
    Hindi: "पहले से जारी आयुष्मान भारत PM-JAY कार्ड या ई-कार्ड (यदि पहले से जारी किया गया हो)"
  },

  "Mobile number (for OTP, communication or verification where applicable)": {
    Telugu: "మొబైల్ నంబర్ (వర్తించే సందర్భాల్లో OTP, సమాచారం పంపడం లేదా ధృవీకరణ కోసం)",
    Hindi: "मोबाइल नंबर (जहाँ लागू हो, OTP, संचार या सत्यापन के लिए)"
  },
    // Scheme 38: Chief Minister's Overseas Scholarship Scheme for Minorities

  "Minority community or caste certificate issued by the competent authority (mandatory for minority-category verification)": {
    Telugu: "సంబంధిత అధికారి జారీ చేసిన మైనారిటీ కమ్యూనిటీ లేదా కుల ధృవీకరణ పత్రం (మైనారిటీ వర్గ నిర్ధారణ కోసం తప్పనిసరి)",
    Hindi: "सक्षम प्राधिकारी द्वारा जारी अल्पसंख्यक समुदाय या जाति प्रमाण पत्र (अल्पसंख्यक श्रेणी के सत्यापन के लिए अनिवार्य)"
  },

  "Income certificate issued through MeeSeva (mandatory: family income must satisfy the applicable scheme limit)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (తప్పనిసరి: కుటుంబ ఆదాయం వర్తించే పథకం పరిమితికి అనుగుణంగా ఉండాలి)",
    Hindi: "मीसेवा के माध्यम से जारी आय प्रमाण पत्र (अनिवार्य: पारिवारिक आय योजना की लागू सीमा के भीतर होनी चाहिए)"
  },

  "Date-of-birth certificate or accepted age proof (mandatory for age eligibility verification)": {
    Telugu: "జనన ధృవీకరణ పత్రం లేదా ఆమోదయోగ్యమైన వయస్సు రుజువు (వయస్సు అర్హత నిర్ధారణ కోసం తప్పనిసరి)",
    Hindi: "जन्म प्रमाण पत्र या मान्य आयु प्रमाण (आयु पात्रता सत्यापन के लिए अनिवार्य)"
  },

  "Aadhaar card (mandatory for identity verification)": {
    Telugu: "ఆధార్ కార్డు (గుర్తింపు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "आधार कार्ड (पहचान सत्यापन के लिए अनिवार्य)"
  },

  "Telangana ePASS ID and completed online scholarship application (mandatory for application identification)": {
    Telugu: "తెలంగాణ ePASS ఐడీ మరియు పూర్తి చేసిన ఆన్‌లైన్ స్కాలర్‌షిప్ దరఖాస్తు (దరఖాస్తు గుర్తింపు కోసం తప్పనిసరి)",
    Hindi: "तेलंगाना ePASS आईडी और पूरा किया हुआ ऑनलाइन छात्रवृत्ति आवेदन (आवेदन की पहचान के लिए अनिवार्य)"
  },

  "Telangana residential or nativity certificate (mandatory for State residency verification)": {
    Telugu: "తెలంగాణ నివాస లేదా స్థానికత ధృవీకరణ పత్రం (రాష్ట్ర నివాస నిర్ధారణ కోసం తప్పనిసరి)",
    Hindi: "तेलंगाना निवास या मूल निवास प्रमाण पत्र (राज्य का निवासी होने के सत्यापन के लिए अनिवार्य)"
  },

  "Academic marksheets and certificates from SSC, Intermediate and Graduation or Post-Graduation (as applicable to the course)": {
    Telugu: "SSC, ఇంటర్మీడియట్ మరియు గ్రాడ్యుయేషన్ లేదా పోస్ట్ గ్రాడ్యుయేషన్ విద్యా మార్కుల మెమోలు మరియు ధృవీకరణ పత్రాలు (కోర్సుకు వర్తించే విధంగా)",
    Hindi: "SSC, इंटरमीडिएट और स्नातक या स्नातकोत्तर की शैक्षणिक अंकसूचियाँ और प्रमाण पत्र (पाठ्यक्रम के अनुसार जहाँ लागू हों)"
  },

  "GRE or GMAT scorecard (mandatory qualifying test score as prescribed by the scheme)": {
    Telugu: "GRE లేదా GMAT స్కోర్‌కార్డు (పథకం ప్రకారం నిర్దేశించిన అర్హత పరీక్ష స్కోరు తప్పనిసరి)",
    Hindi: "GRE या GMAT स्कोरकार्ड (योजना के अनुसार निर्धारित अर्हता परीक्षा का स्कोर अनिवार्य)"
  },

  "TOEFL or IELTS scorecard (mandatory English proficiency test score as prescribed by the scheme)": {
    Telugu: "TOEFL లేదా IELTS స్కోర్‌కార్డు (పథకం ప్రకారం నిర్దేశించిన ఆంగ్ల భాషా ప్రావీణ్య పరీక్ష స్కోరు తప్పనిసరి)",
    Hindi: "TOEFL या IELTS स्कोरकार्ड (योजना के अनुसार निर्धारित अंग्रेज़ी भाषा दक्षता परीक्षा का स्कोर अनिवार्य)"
  },

  "Foreign university admission offer letter, I-20 or equivalent admission document (mandatory)": {
    Telugu: "విదేశీ విశ్వవిద్యాలయ ప్రవేశ ఆఫర్ లేఖ, I-20 లేదా దానికి సమానమైన ప్రవేశ పత్రం (తప్పనిసరి)",
    Hindi: "विदेशी विश्वविद्यालय का प्रवेश प्रस्ताव पत्र, I-20 या उसके समकक्ष प्रवेश दस्तावेज़ (अनिवार्य)"
  },

  "Latest income-tax assessment or tax return document (required under the scheme guidelines)": {
    Telugu: "తాజా ఆదాయపు పన్ను అంచనా లేదా పన్ను రిటర్న్ పత్రం (పథక మార్గదర్శకాల ప్రకారం అవసరం)",
    Hindi: "नवीनतम आयकर निर्धारण या टैक्स रिटर्न दस्तावेज़ (योजना के दिशानिर्देशों के अनुसार आवश्यक)"
  },

  "Nationalised bank passbook copy showing account holder name, account number and IFSC (mandatory for scholarship payment details)": {
    Telugu: "ఖాతాదారుడి పేరు, ఖాతా నంబర్ మరియు IFSC చూపించే జాతీయ బ్యాంకు పాస్‌బుక్ నకలు (స్కాలర్‌షిప్ చెల్లింపుల వివరాల కోసం తప్పనిసరి)",
    Hindi: "खाताधारक का नाम, खाता संख्या और IFSC दर्शाने वाली राष्ट्रीयकृत बैंक पासबुक की प्रति (छात्रवृत्ति भुगतान विवरण के लिए अनिवार्य)"
  },

  "Recent passport-size photograph (mandatory for online application)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (ఆన్‌లైన్ దరఖాస్తు కోసం తప్పనిసరి)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (ऑनलाइन आवेदन के लिए अनिवार्य)"
  },

  "Self-certification that no other child from the same family has received the scholarship (where required under the scheme guidelines)": {
    Telugu: "అదే కుటుంబానికి చెందిన మరే ఇతర పిల్లవాడు స్కాలర్‌షిప్ పొందలేదని తెలిపే స్వీయ ధృవీకరణ పత్రం (పథక మార్గదర్శకాల ప్రకారం అవసరమైనప్పుడు)",
    Hindi: "स्व-प्रमाण पत्र कि उसी परिवार के किसी अन्य बच्चे ने छात्रवृत्ति प्राप्त नहीं की है (योजना के दिशानिर्देशों के अनुसार जहाँ आवश्यक हो)"
  },

  "Original Graduation or Post-Graduation transcripts (where required during certificate verification)": {
    Telugu: "గ్రాడ్యుయేషన్ లేదా పోస్ట్ గ్రాడ్యుయేషన్ అసలు మార్కుల రికార్డులు (ధృవీకరణ పత్రాల పరిశీలన సమయంలో అవసరమైనప్పుడు)",
    Hindi: "स्नातक या स्नातकोत्तर की मूल अंकसूचियाँ (प्रमाण पत्र सत्यापन के दौरान जहाँ आवश्यक हों)"
  },

  "Student visa or other appropriate visa documentation (required for overseas study and subsequent verification)": {
    Telugu: "విద్యార్థి వీసా లేదా ఇతర తగిన వీసా పత్రాలు (విదేశాల్లో చదువుకోవడానికి మరియు తదుపరి ధృవీకరణ కోసం అవసరం)",
    Hindi: "विद्यार्थी वीज़ा या अन्य उपयुक्त वीज़ा दस्तावेज़ (विदेश में पढ़ाई और बाद के सत्यापन के लिए आवश्यक)"
  },

  "Any additional documents requested by the Telangana Minorities Welfare Department during verification": {
    Telugu: "ధృవీకరణ సమయంలో తెలంగాణ మైనారిటీస్ సంక్షేమ శాఖ కోరిన అదనపు పత్రాలు",
    Hindi: "सत्यापन के दौरान तेलंगाना अल्पसंख्यक कल्याण विभाग द्वारा माँगे गए कोई भी अतिरिक्त दस्तावेज़"
  },
    // Scheme 31: Deendayal Antyodaya Yojana - National Rural Livelihoods Mission

  "SHG member details and group membership register (maintained by the Self-Help Group)": {
    Telugu: "స్వయం సహాయక సంఘం (SHG) సభ్యుల వివరాలు మరియు సభ్యత్వ రిజిస్టర్ (సంఘం నిర్వహించేది)",
    Hindi: "स्वयं सहायता समूह (SHG) के सदस्यों का विवरण और समूह सदस्यता रजिस्टर (समूह द्वारा रखा जाता है)"
  },

  "Identity proof of SHG office bearers (required for bank KYC when opening the SHG account)": {
    Telugu: "SHG పదవీ బాధ్యతలు నిర్వహించే సభ్యుల గుర్తింపు రుజువు (SHG ఖాతా తెరిచేటప్పుడు బ్యాంక్ KYC కోసం అవసరం)",
    Hindi: "SHG पदाधिकारियों का पहचान प्रमाण (SHG खाता खोलते समय बैंक KYC के लिए आवश्यक)"
  },

  "Address proof of SHG office bearers (as required by the bank for KYC)": {
    Telugu: "SHG పదవీ బాధ్యతలు నిర్వహించే సభ్యుల చిరునామా రుజువు (KYC కోసం బ్యాంకు కోరిన విధంగా)",
    Hindi: "SHG पदाधिकारियों का पता प्रमाण (KYC के लिए बैंक की आवश्यकता के अनुसार)"
  },

  "SHG formation resolution and meeting minutes (maintained by the group)": {
    Telugu: "SHG ఏర్పాటు తీర్మానం మరియు సమావేశాల మినిట్స్ (సంఘం నిర్వహించేవి)",
    Hindi: "SHG गठन का प्रस्ताव और बैठकों की कार्यवाही (समूह द्वारा रखी जाती है)"
  },

  "SHG savings bank account details or passbook (for financial transactions and scheme support)": {
    Telugu: "SHG పొదుపు బ్యాంకు ఖాతా వివరాలు లేదా పాస్‌బుక్ (ఆర్థిక లావాదేవీలు మరియు పథక సహాయం కోసం)",
    Hindi: "SHG बचत बैंक खाते का विवरण या पासबुक (वित्तीय लेन-देन और योजना सहायता के लिए)"
  },

  "SHG records of regular meetings, savings, internal lending and loan repayments (used to assess group functioning)": {
    Telugu: "SHG క్రమం తప్పకుండా నిర్వహించే సమావేశాలు, పొదుపులు, అంతర్గత రుణాలు మరియు రుణ తిరిగి చెల్లింపుల రికార్డులు (సంఘం పనితీరును అంచనా వేయడానికి ఉపయోగిస్తారు)",
    Hindi: "SHG की नियमित बैठकों, बचत, आंतरिक ऋण और ऋण चुकौती के अभिलेख (समूह के कार्यों का आकलन करने के लिए उपयोग किए जाते हैं)"
  },

  "SHG books of accounts and financial records (required for assessment of eligible financial assistance or credit linkage)": {
    Telugu: "SHG ఖాతా పుస్తకాలు మరియు ఆర్థిక రికార్డులు (అర్హమైన ఆర్థిక సహాయం లేదా రుణ అనుసంధానాన్ని అంచనా వేయడానికి అవసరం)",
    Hindi: "SHG की लेखा पुस्तकें और वित्तीय अभिलेख (पात्र वित्तीय सहायता या ऋण सुविधा का आकलन करने के लिए आवश्यक)"
  },

  "SHG grading or eligibility assessment records (where required for revolving fund or bank credit)": {
    Telugu: "SHG గ్రేడింగ్ లేదా అర్హత అంచనా రికార్డులు (రివాల్వింగ్ ఫండ్ లేదా బ్యాంకు రుణం కోసం అవసరమైనప్పుడు)",
    Hindi: "SHG ग्रेडिंग या पात्रता मूल्यांकन अभिलेख (रिवॉल्विंग फंड या बैंक ऋण के लिए जहाँ आवश्यक हों)"
  },

  "SHG members' Aadhaar or other accepted KYC details (conditional: where required by the bank or programme for verification)": {
    Telugu: "SHG సభ్యుల ఆధార్ లేదా ఆమోదించబడిన ఇతర KYC వివరాలు (ధృవీకరణ కోసం బ్యాంకు లేదా కార్యక్రమం కోరినప్పుడు మాత్రమే వర్తిస్తాయి)",
    Hindi: "SHG सदस्यों का आधार या अन्य स्वीकृत KYC विवरण (सत्यापन के लिए बैंक या कार्यक्रम द्वारा माँगे जाने पर ही लागू)"
  },

  "PAN card or Form 60 (as applicable under bank KYC requirements)": {
    Telugu: "PAN కార్డు లేదా ఫారం 60 (బ్యాంకు KYC నిబంధనల ప్రకారం వర్తించే విధంగా)",
    Hindi: "PAN कार्ड या फॉर्म 60 (बैंक KYC आवश्यकताओं के अनुसार जहाँ लागू हो)"
  },

  "SHG members' resolution authorising a bank loan application (conditional: for credit linkage)": {
    Telugu: "బ్యాంకు రుణ దరఖాస్తుకు అనుమతినిస్తూ SHG సభ్యులు ఆమోదించిన తీర్మానం (రుణ అనుసంధానం కోసం మాత్రమే వర్తిస్తుంది)",
    Hindi: "बैंक ऋण आवेदन को अधिकृत करने वाला SHG सदस्यों का प्रस्ताव (केवल ऋण सुविधा से जुड़ने के लिए लागू)"
  },

  "Completed SHG bank loan application form (conditional: when applying for bank credit)": {
    Telugu: "పూర్తి చేసిన SHG బ్యాంకు రుణ దరఖాస్తు ఫారం (బ్యాంకు రుణం కోసం దరఖాస్తు చేసినప్పుడు మాత్రమే వర్తిస్తుంది)",
    Hindi: "भरा हुआ SHG बैंक ऋण आवेदन फॉर्म (केवल बैंक ऋण के लिए आवेदन करते समय लागू)"
  },

  "Inter-se agreement among SHG members and loan agreement with the bank (conditional: for credit linkage)": {
    Telugu: "SHG సభ్యుల మధ్య పరస్పర ఒప్పందం మరియు బ్యాంకుతో రుణ ఒప్పందం (రుణ అనుసంధానం కోసం మాత్రమే వర్తిస్తుంది)",
    Hindi: "SHG सदस्यों के बीच आपसी समझौता और बैंक के साथ ऋण समझौता (केवल ऋण सुविधा से जुड़ने के लिए लागू)"
  },

  "Micro Credit Plan (MCP) or proposed livelihood activity and credit requirement details (where required for financial assistance or bank linkage)": {
    Telugu: "మైక్రో క్రెడిట్ ప్లాన్ (MCP) లేదా ప్రతిపాదిత జీవనోపాధి కార్యకలాపం మరియు రుణ అవసరాల వివరాలు (ఆర్థిక సహాయం లేదా బ్యాంకు రుణ అనుసంధానం కోసం అవసరమైనప్పుడు)",
    Hindi: "माइक्रो क्रेडिट प्लान (MCP) या प्रस्तावित आजीविका गतिविधि और ऋण आवश्यकता का विवरण (वित्तीय सहायता या बैंक ऋण सुविधा के लिए जहाँ आवश्यक हो)"
  },

  "Federation registration and authorisation documents (conditional: for federation-level applications, where applicable)": {
    Telugu: "సమాఖ్య నమోదు మరియు అధికార పత్రాలు (వర్తించే సందర్భాల్లో సమాఖ్య స్థాయి దరఖాస్తుల కోసం మాత్రమే)",
    Hindi: "महासंघ के पंजीकरण और प्राधिकरण दस्तावेज़ (जहाँ लागू हो, केवल महासंघ स्तर के आवेदनों के लिए)"
  },
    // Scheme 32: Telangana Financial Assistance for Students (FAST)

  "Student's Aadhaar card or Aadhaar number (mandatory for identity verification and ePASS registration)": {
    Telugu: "విద్యార్థి ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (గుర్తింపు ధృవీకరణ మరియు ePASS నమోదు కోసం తప్పనిసరి)",
    Hindi: "विद्यार्थी का आधार कार्ड या आधार नंबर (पहचान सत्यापन और ePASS पंजीकरण के लिए अनिवार्य)"
  },

  "Caste or community certificate issued through MeeSeva (conditional: according to the student's eligible category)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన కుల లేదా కమ్యూనిటీ ధృవీకరణ పత్రం (విద్యార్థి అర్హత గల వర్గాన్ని బట్టి వర్తిస్తుంది)",
    Hindi: "मीसेवा के माध्यम से जारी जाति या समुदाय प्रमाण पत्र (विद्यार्थी की पात्र श्रेणी के अनुसार लागू)"
  },

  "Income certificate issued through MeeSeva (mandatory where required to establish family income eligibility)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (కుటుంబ ఆదాయ అర్హతను నిర్ధారించడానికి అవసరమైనప్పుడు తప్పనిసరి)",
    Hindi: "मीसेवा के माध्यम से जारी आय प्रमाण पत्र (पारिवारिक आय की पात्रता स्थापित करने के लिए जहाँ आवश्यक हो वहाँ अनिवार्य)"
  },

  "Student's Aadhaar-seeded bank account details or passbook (required for scholarship or fee-assistance payments; account-holder rules depend on student age and applicable instructions)": {
    Telugu: "విద్యార్థి ఆధార్‌తో అనుసంధానించిన బ్యాంకు ఖాతా వివరాలు లేదా పాస్‌బుక్ (స్కాలర్‌షిప్ లేదా ఫీజు సహాయ చెల్లింపుల కోసం అవసరం; ఖాతాదారునికి సంబంధించిన నిబంధనలు విద్యార్థి వయస్సు మరియు వర్తించే సూచనలపై ఆధారపడి ఉంటాయి)",
    Hindi: "विद्यार्थी के आधार से जुड़े बैंक खाते का विवरण या पासबुक (छात्रवृत्ति या शुल्क सहायता के भुगतान के लिए आवश्यक; खाताधारक संबंधी नियम विद्यार्थी की आयु और लागू निर्देशों पर निर्भर करते हैं)"
  },

  "Student's recent passport-size photograph (required for application registration)": {
    Telugu: "విద్యార్థి ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (దరఖాస్తు నమోదు కోసం అవసరం)",
    Hindi: "विद्यार्थी की हाल ही में खींची गई पासपोर्ट आकार की फोटो (आवेदन पंजीकरण के लिए आवश्यक)"
  },

  "Study certificates or bonafide certificate (required to establish educational history and current study details)": {
    Telugu: "స్టడీ సర్టిఫికెట్లు లేదా బోనఫైడ్ ధృవీకరణ పత్రం (విద్యా చరిత్ర మరియు ప్రస్తుత చదువు వివరాలను నిర్ధారించడానికి అవసరం)",
    Hindi: "अध्ययन प्रमाण पत्र या बोनाफाइड प्रमाण पत्र (शैक्षणिक इतिहास और वर्तमान अध्ययन विवरण स्थापित करने के लिए आवश्यक)"
  },

  "Previous academic marks memos or examination results (conditional: as required for fresh or renewal application verification)": {
    Telugu: "గత విద్యా సంవత్సరాల మార్కుల మెమోలు లేదా పరీక్ష ఫలితాలు (కొత్త లేదా రెన్యువల్ దరఖాస్తు ధృవీకరణకు అవసరమైనప్పుడు వర్తిస్తాయి)",
    Hindi: "पिछले शैक्षणिक वर्षों की अंकसूचियाँ या परीक्षा परिणाम (नए या नवीनीकरण आवेदन के सत्यापन के लिए जहाँ आवश्यक हों)"
  },

  "College admission and course details (mandatory for verifying eligible institution, course and admission)": {
    Telugu: "కళాశాల ప్రవేశం మరియు కోర్సు వివరాలు (అర్హత గల విద్యాసంస్థ, కోర్సు మరియు ప్రవేశాన్ని ధృవీకరించడానికి తప్పనిసరి)",
    Hindi: "कॉलेज में प्रवेश और पाठ्यक्रम का विवरण (पात्र संस्थान, पाठ्यक्रम और प्रवेश सत्यापन के लिए अनिवार्य)"
  },

  "CET rank card and allotment order (conditional: for students admitted through an applicable Common Entrance Test)": {
    Telugu: "CET ర్యాంక్ కార్డు మరియు సీటు కేటాయింపు ఉత్తర్వు (వర్తించే ఉమ్మడి ప్రవేశ పరీక్ష ద్వారా ప్రవేశం పొందిన విద్యార్థులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "CET रैंक कार्ड और सीट आवंटन आदेश (लागू सामान्य प्रवेश परीक्षा के माध्यम से प्रवेश पाने वाले विद्यार्थियों के लिए ही लागू)"
  },

  "SSC or equivalent certificate (where required for date-of-birth and educational verification)": {
    Telugu: "SSC లేదా దానికి సమానమైన ధృవీకరణ పత్రం (జనన తేదీ మరియు విద్యా వివరాల ధృవీకరణ కోసం అవసరమైనప్పుడు)",
    Hindi: "SSC या समकक्ष प्रमाण पत्र (जन्मतिथि और शैक्षणिक सत्यापन के लिए जहाँ आवश्यक हो)"
  },

  "Completed Telangana ePASS FAST scholarship application and acknowledgement (mandatory for application tracking and verification)": {
    Telugu: "పూర్తి చేసిన తెలంగాణ ePASS FAST స్కాలర్‌షిప్ దరఖాస్తు మరియు రసీదు (దరఖాస్తు ట్రాకింగ్ మరియు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "पूरा किया हुआ तेलंगाना ePASS FAST छात्रवृत्ति आवेदन और पावती (आवेदन की स्थिति जानने और सत्यापन के लिए अनिवार्य)"
  },

  "Seven consecutive years of study certificates (conditional: where required by the ePASS portal or welfare department)": {
    Telugu: "వరుసగా ఏడు సంవత్సరాల స్టడీ సర్టిఫికెట్లు (ePASS పోర్టల్ లేదా సంక్షేమ శాఖ కోరినప్పుడు మాత్రమే వర్తిస్తాయి)",
    Hindi: "लगातार सात वर्षों के अध्ययन प्रमाण पत्र (ePASS पोर्टल या कल्याण विभाग द्वारा माँगे जाने पर ही लागू)"
  },

  "Disability certificate (conditional: for students claiming disability-category eligibility)": {
    Telugu: "వైకల్య ధృవీకరణ పత్రం (వైకల్య వర్గం కింద అర్హత కోరే విద్యార్థులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "दिव्यांगता प्रमाण पत्र (दिव्यांग श्रेणी के अंतर्गत पात्रता का दावा करने वाले विद्यार्थियों के लिए ही लागू)"
  },

  "Any additional documents requested by the concerned Welfare Department or ePASS portal": {
    Telugu: "సంబంధిత సంక్షేమ శాఖ లేదా ePASS పోర్టల్ కోరిన అదనపు పత్రాలు",
    Hindi: "संबंधित कल्याण विभाग या ePASS पोर्टल द्वारा माँगे गए कोई भी अतिरिक्त दस्तावेज़"
  },
    // Scheme 15: Indiramma Aatmeeya Bharosa

  "MGNREGS Job Card photocopy (mandatory)": {
    Telugu: "MGNREGS జాబ్ కార్డు ఫోటోకాపీ (తప్పనిసరి)",
    Hindi: "MGNREGS जॉब कार्ड की फोटोकॉपी (अनिवार्य)"
  },

  "Aadhaar card photocopy (mandatory)": {
    Telugu: "ఆధార్ కార్డు ఫోటోకాపీ (తప్పనిసరి)",
    Hindi: "आधार कार्ड की फोटोकॉपी (अनिवार्य)"
  },

  "White Ration Card photocopy (mandatory)": {
    Telugu: "తెల్ల రేషన్ కార్డు ఫోటోకాపీ (తప్పనిసరి)",
    Hindi: "सफेद राशन कार्ड की फोटोकॉपी (अनिवार्य)"
  },

  "Bank passbook first page showing account details (mandatory)": {
    Telugu: "ఖాతా వివరాలు చూపించే బ్యాంకు పాస్‌బుక్ మొదటి పేజీ (తప్పనిసరి)",
    Hindi: "खाते का विवरण दर्शाने वाली बैंक पासबुक का पहला पृष्ठ (अनिवार्य)"
  },
    // Scheme 18: Indiramma Illu

  "Food Security Card or White Ration Card (used for BPL eligibility verification)": {
    Telugu: "ఆహార భద్రత కార్డు లేదా తెల్ల రేషన్ కార్డు (BPL అర్హతను నిర్ధారించడానికి ఉపయోగిస్తారు)",
    Hindi: "खाद्य सुरक्षा कार्ड या सफेद राशन कार्ड (BPL पात्रता सत्यापन के लिए उपयोग किया जाता है)"
  },

  "Aadhaar card or Aadhaar number (for identity verification and Aadhaar-based DBT)": {
    Telugu: "ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (గుర్తింపు ధృవీకరణ మరియు ఆధార్ ఆధారిత DBT కోసం)",
    Hindi: "आधार कार्ड या आधार नंबर (पहचान सत्यापन और आधार आधारित DBT के लिए)"
  },

  "Praja Palana application details or acknowledgement (for application identification)": {
    Telugu: "ప్రజా పాలన దరఖాస్తు వివరాలు లేదా రసీదు (దరఖాస్తు గుర్తింపు కోసం)",
    Hindi: "प्रजा पालन आवेदन का विवरण या पावती (आवेदन की पहचान के लिए)"
  },

  "Land ownership documents or Pattadar Passbook (conditional: for applicants who own a house site)": {
    Telugu: "భూమి యాజమాన్య పత్రాలు లేదా పట్టాదార్ పాస్‌బుక్ (ఇంటి స్థలం కలిగిన దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "भूमि स्वामित्व दस्तावेज़ या पट्टादार पासबुक (केवल उन आवेदकों के लिए लागू जिनके पास घर का प्लॉट है)"
  },

  "Government land or house-site allotment details (conditional: for beneficiaries provided a site by the Government)": {
    Telugu: "ప్రభుత్వ భూమి లేదా ఇంటి స్థలం కేటాయింపు వివరాలు (ప్రభుత్వం ద్వారా స్థలం పొందిన లబ్ధిదారులకు మాత్రమే వర్తిస్తాయి)",
    Hindi: "सरकारी भूमि या आवासीय भूखंड आवंटन का विवरण (केवल उन लाभार्थियों के लिए लागू जिन्हें सरकार द्वारा भूखंड दिया गया है)"
  },

  "Bank passbook or bank account details (for receiving financial assistance through DBT)": {
    Telugu: "DBT ద్వారా ఆర్థిక సహాయం పొందడానికి బ్యాంకు పాస్‌బుక్ లేదా బ్యాంకు ఖాతా వివరాలు",
    Hindi: "DBT के माध्यम से वित्तीय सहायता प्राप्त करने के लिए बैंक पासबुक या बैंक खाते का विवरण"
  },

  "Telangana residence details (for village or Urban Local Body residency verification)": {
    Telugu: "తెలంగాణ నివాస వివరాలు (గ్రామం లేదా పట్టణ స్థానిక సంస్థ పరిధిలో నివాసాన్ని నిర్ధారించడానికి)",
    Hindi: "तेलंगाना निवास का विवरण (गाँव या शहरी स्थानीय निकाय क्षेत्र में निवास सत्यापन के लिए)"
  },

  "Current house details and photographs (captured during official field verification, where required)": {
    Telugu: "ప్రస్తుత ఇంటి వివరాలు మరియు ఫోటోలు (అధికారిక క్షేత్రస్థాయి పరిశీలన సమయంలో అవసరమైనప్పుడు తీసేవి)",
    Hindi: "वर्तमान मकान का विवरण और तस्वीरें (आधिकारिक क्षेत्रीय सत्यापन के दौरान जहाँ आवश्यक हो वहाँ ली जाती हैं)"
  },
    // Scheme 39: KCR Kit Scheme

  "Mother's Aadhaar card or Aadhaar number (required for beneficiary identification and registration)": {
    Telugu: "తల్లి ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (లబ్ధిదారుల గుర్తింపు మరియు నమోదు కోసం అవసరం)",
    Hindi: "माता का आधार कार्ड या आधार नंबर (लाभार्थी की पहचान और पंजीकरण के लिए आवश्यक)"
  },

  "Aadhaar-linked bank account details or bank passbook copy showing account holder name, account number and IFSC (required for DBT payments)": {
    Telugu: "ఖాతాదారుడి పేరు, ఖాతా నంబర్ మరియు IFSC చూపించే ఆధార్‌తో అనుసంధానించిన బ్యాంకు ఖాతా వివరాలు లేదా పాస్‌బుక్ నకలు (DBT చెల్లింపుల కోసం అవసరం)",
    Hindi: "खाताधारक का नाम, खाता संख्या और IFSC दर्शाने वाले आधार से जुड़े बैंक खाते का विवरण या पासबुक की प्रति (DBT भुगतान के लिए आवश्यक)"
  },

  "Mother and Child Protection (MCP) card or pregnancy registration details (used to record pregnancy and antenatal care)": {
    Telugu: "తల్లి మరియు శిశు సంరక్షణ (MCP) కార్డు లేదా గర్భధారణ నమోదు వివరాలు (గర్భధారణ మరియు ప్రసవానికి ముందు సంరక్షణ వివరాలను నమోదు చేయడానికి ఉపయోగిస్తారు)",
    Hindi: "मातृ एवं शिशु सुरक्षा (MCP) कार्ड या गर्भावस्था पंजीकरण विवरण (गर्भावस्था और प्रसवपूर्व देखभाल का रिकॉर्ड रखने के लिए उपयोग किया जाता है)"
  },

  "Last Menstrual Period (LMP) date and pregnancy registration date (required registration information)": {
    Telugu: "చివరి రుతుస్రావం (LMP) తేదీ మరియు గర్భధారణ నమోదు తేదీ (నమోదు కోసం అవసరమైన సమాచారం)",
    Hindi: "अंतिम मासिक धर्म (LMP) की तारीख और गर्भावस्था पंजीकरण की तारीख (पंजीकरण के लिए आवश्यक जानकारी)"
  },

  "Mother's name, age, residential address and mobile number (required beneficiary registration details)": {
    Telugu: "తల్లి పేరు, వయస్సు, నివాస చిరునామా మరియు మొబైల్ నంబర్ (లబ్ధిదారుల నమోదు కోసం అవసరమైన వివరాలు)",
    Hindi: "माता का नाम, आयु, आवासीय पता और मोबाइल नंबर (लाभार्थी पंजीकरण के लिए आवश्यक विवरण)"
  },

  "Antenatal Care (ANC) check-up records (used to verify the required pregnancy health check-ups and benefit milestones)": {
    Telugu: "ప్రసవానికి ముందు సంరక్షణ (ANC) పరీక్షల రికార్డులు (అవసరమైన గర్భధారణ ఆరోగ్య పరీక్షలు మరియు ప్రయోజనాల దశలను ధృవీకరించడానికి ఉపయోగిస్తారు)",
    Hindi: "प्रसवपूर्व देखभाल (ANC) जाँच के अभिलेख (आवश्यक गर्भावस्था स्वास्थ्य जाँच और लाभ की निर्धारित शर्तों का सत्यापन करने के लिए उपयोग किए जाते हैं)"
  },

  "Government hospital or Public Health Centre registration and delivery records (required to verify eligible institutional delivery)": {
    Telugu: "ప్రభుత్వ ఆసుపత్రి లేదా ప్రజారోగ్య కేంద్రం నమోదు మరియు ప్రసవ రికార్డులు (అర్హమైన ఆసుపత్రి ప్రసవాన్ని ధృవీకరించడానికి అవసరం)",
    Hindi: "सरकारी अस्पताल या सार्वजनिक स्वास्थ्य केंद्र के पंजीकरण और प्रसव संबंधी अभिलेख (पात्र संस्थागत प्रसव के सत्यापन के लिए आवश्यक)"
  },

  "Newborn baby's birth and immunisation records (used to verify post-delivery benefit milestones)": {
    Telugu: "నవజాత శిశువు జనన మరియు టీకాల రికార్డులు (ప్రసవానంతర ప్రయోజనాల దశలను ధృవీకరించడానికి ఉపయోగిస్తారు)",
    Hindi: "नवजात शिशु के जन्म और टीकाकरण के अभिलेख (प्रसव के बाद मिलने वाले लाभों की निर्धारित शर्तों का सत्यापन करने के लिए उपयोग किए जाते हैं)"
  },

  "Husband's Aadhaar or identity details (if requested by the registration facility; not established as a universal mandatory document)": {
    Telugu: "భర్త ఆధార్ లేదా గుర్తింపు వివరాలు (నమోదు కేంద్రం కోరినప్పుడు మాత్రమే; అందరికీ తప్పనిసరి పత్రంగా నిర్దేశించబడలేదు)",
    Hindi: "पति का आधार या पहचान विवरण (पंजीकरण केंद्र द्वारा माँगे जाने पर ही; सभी के लिए अनिवार्य दस्तावेज़ निर्धारित नहीं है)"
  },

  "Additional documents requested by the Medical Officer or concerned government health facility during beneficiary verification": {
    Telugu: "లబ్ధిదారుల ధృవీకరణ సమయంలో వైద్య అధికారి లేదా సంబంధిత ప్రభుత్వ ఆరోగ్య కేంద్రం కోరిన అదనపు పత్రాలు",
    Hindi: "लाभार्थी सत्यापन के दौरान चिकित्सा अधिकारी या संबंधित सरकारी स्वास्थ्य केंद्र द्वारा माँगे गए अतिरिक्त दस्तावेज़"
  },
    // Scheme 16: Mahalakshmi Scheme

  "Aadhaar card or other accepted government-issued photo identity proof (for identity verification and free bus travel)": {
    Telugu: "ఆధార్ కార్డు లేదా ప్రభుత్వం ఆమోదించిన ఇతర ఫోటో గుర్తింపు పత్రం (గుర్తింపు ధృవీకరణ మరియు ఉచిత బస్సు ప్రయాణం కోసం)",
    Hindi: "आधार कार्ड या सरकार द्वारा स्वीकृत अन्य फोटो पहचान प्रमाण (पहचान सत्यापन और मुफ्त बस यात्रा के लिए)"
  },

  "Telangana residence proof (where required to establish eligibility)": {
    Telugu: "తెలంగాణ నివాస ధృవీకరణ పత్రం (అర్హతను నిర్ధారించడానికి అవసరమైనప్పుడు)",
    Hindi: "तेलंगाना निवास प्रमाण पत्र (पात्रता स्थापित करने के लिए जहाँ आवश्यक हो)"
  },

  "White Food Security Card or ration card (mandatory for the ₹500 LPG cylinder subsidy)": {
    Telugu: "తెల్ల ఆహార భద్రత కార్డు లేదా రేషన్ కార్డు (₹500 LPG సిలిండర్ సబ్సిడీ కోసం తప్పనిసరి)",
    Hindi: "सफेद खाद्य सुरक्षा कार्ड या राशन कार्ड (₹500 LPG सिलेंडर सब्सिडी के लिए अनिवार्य)"
  },

  "Active domestic LPG connection details in the applicant's name (mandatory for the LPG subsidy)": {
    Telugu: "దరఖాస్తుదారుడి పేరుతో ఉన్న క్రియాశీల గృహ వినియోగ LPG కనెక్షన్ వివరాలు (LPG సబ్సిడీ కోసం తప్పనిసరి)",
    Hindi: "आवेदक के नाम पर सक्रिय घरेलू LPG कनेक्शन का विवरण (LPG सब्सिडी के लिए अनिवार्य)"
  },

  "Praja Palana application or beneficiary registration details (for the LPG subsidy)": {
    Telugu: "ప్రజా పాలన దరఖాస్తు లేదా లబ్ధిదారుల నమోదు వివరాలు (LPG సబ్సిడీ కోసం)",
    Hindi: "प्रजा पालन आवेदन या लाभार्थी पंजीकरण विवरण (LPG सब्सिडी के लिए)"
  },

  "Bank account details (where required for applicable DBT payments)": {
    Telugu: "బ్యాంకు ఖాతా వివరాలు (వర్తించే DBT చెల్లింపుల కోసం అవసరమైనప్పుడు)",
    Hindi: "बैंक खाते का विवरण (लागू DBT भुगतानों के लिए जहाँ आवश्यक हो)"
  },
    // Scheme 33: Mahatma Jyotiba Phule BC Overseas Vidya Nidhi

  "Caste or community certificate issued through MeeSeva (mandatory: for BC category verification)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన కుల లేదా సామాజిక వర్గ ధృవీకరణ పత్రం (BC వర్గం నిర్ధారణ కోసం తప్పనిసరి)",
    Hindi: "मीसेवा के माध्यम से जारी जाति या समुदाय प्रमाण पत्र (BC श्रेणी के सत्यापन के लिए अनिवार्य)"
  },

  "Income certificate issued through MeeSeva (mandatory: to establish family income eligibility)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (కుటుంబ ఆదాయ అర్హతను నిర్ధారించడానికి తప్పనిసరి)",
    Hindi: "मीसेवा के माध्यम से जारी आय प्रमाण पत्र (परिवार की आय संबंधी पात्रता स्थापित करने के लिए अनिवार्य)"
  },

  "Date-of-birth proof or birth certificate (mandatory: for age eligibility verification)": {
    Telugu: "పుట్టిన తేదీ రుజువు లేదా జనన ధృవీకరణ పత్రం (వయస్సు అర్హతను నిర్ధారించడానికి తప్పనిసరి)",
    Hindi: "जन्म तिथि का प्रमाण या जन्म प्रमाण पत्र (आयु संबंधी पात्रता के सत्यापन के लिए अनिवार्य)"
  },

  "Aadhaar card (mandatory: for identity verification)": {
    Telugu: "ఆధార్ కార్డు (గుర్తింపు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "आधार कार्ड (पहचान सत्यापन के लिए अनिवार्य)"
  },

  "Telangana ePASS ID or registration details (required for application identification)": {
    Telugu: "తెలంగాణ ePASS ఐడీ లేదా నమోదు వివరాలు (దరఖాస్తును గుర్తించడానికి అవసరం)",
    Hindi: "तेलंगाना ePASS आईडी या पंजीकरण विवरण (आवेदन की पहचान के लिए आवश्यक)"
  },

  "Residential or nativity certificate (mandatory: to establish Telangana residency)": {
    Telugu: "నివాస లేదా స్థానికత ధృవీకరణ పత్రం (తెలంగాణ నివాసాన్ని నిర్ధారించడానికి తప్పనిసరి)",
    Hindi: "निवास या मूल-निवास प्रमाण पत्र (तेलंगाना में निवास स्थापित करने के लिए अनिवार्य)"
  },

  "Valid passport copy (mandatory: for overseas study application)": {
    Telugu: "చెల్లుబాటు అయ్యే పాస్‌పోర్ట్ నకలు (విదేశీ విద్య దరఖాస్తు కోసం తప్పనిసరి)",
    Hindi: "वैध पासपोर्ट की प्रति (विदेश में पढ़ाई के आवेदन के लिए अनिवार्य)"
  },

  "Academic marksheets and certificates from SSC, Intermediate and Graduation (mandatory: to establish educational qualifications and academic merit)": {
    Telugu: "SSC, ఇంటర్మీడియట్ మరియు డిగ్రీ విద్యకు సంబంధించిన మార్కుల మెమోలు మరియు ధృవీకరణ పత్రాలు (విద్యార్హతలు మరియు విద్యా ప్రతిభను నిర్ధారించడానికి తప్పనిసరి)",
    Hindi: "SSC, इंटरमीडिएट और स्नातक की अंकसूचियाँ एवं प्रमाण पत्र (शैक्षणिक योग्यता और शैक्षणिक मेरिट स्थापित करने के लिए अनिवार्य)"
  },

  "Valid GRE or GMAT scorecard (required as per the current scheme guidelines)": {
    Telugu: "చెల్లుబాటు అయ్యే GRE లేదా GMAT స్కోర్‌కార్డు (ప్రస్తుత పథక మార్గదర్శకాల ప్రకారం అవసరం)",
    Hindi: "वैध GRE या GMAT स्कोरकार्ड (वर्तमान योजना दिशानिर्देशों के अनुसार आवश्यक)"
  },

  "Valid TOEFL, IELTS or PTE scorecard (required as per the current scheme guidelines)": {
    Telugu: "చెల్లుబాటు అయ్యే TOEFL, IELTS లేదా PTE స్కోర్‌కార్డు (ప్రస్తుత పథక మార్గదర్శకాల ప్రకారం అవసరం)",
    Hindi: "वैध TOEFL, IELTS या PTE स्कोरकार्ड (वर्तमान योजना दिशानिर्देशों के अनुसार आवश्यक)"
  },

  "Foreign university admission offer letter, Confirmation of Enrolment (COE) or I-20 document (mandatory: as applicable to the destination country and university)": {
    Telugu: "విదేశీ విశ్వవిద్యాలయ ప్రవేశ ఆఫర్ లేఖ, నమోదు నిర్ధారణ పత్రం (COE) లేదా I-20 పత్రం (గమ్య దేశం మరియు విశ్వవిద్యాలయాన్ని బట్టి తప్పనిసరి)",
    Hindi: "विदेशी विश्वविद्यालय का प्रवेश प्रस्ताव पत्र, नामांकन की पुष्टि (COE) या I-20 दस्तावेज़ (गंतव्य देश और विश्वविद्यालय के अनुसार अनिवार्य)"
  },

  "Valid student visa (mandatory: the current ePASS portal states that only students with COE/I-20 and visa can apply)": {
    Telugu: "చెల్లుబాటు అయ్యే విద్యార్థి వీసా (COE/I-20 మరియు వీసా ఉన్న విద్యార్థులు మాత్రమే దరఖాస్తు చేయగలరని ప్రస్తుత ePASS పోర్టల్ పేర్కొంటోంది; కాబట్టి తప్పనిసరి)",
    Hindi: "वैध छात्र वीज़ा (वर्तमान ePASS पोर्टल के अनुसार केवल COE/I-20 और वीज़ा वाले विद्यार्थी ही आवेदन कर सकते हैं; इसलिए अनिवार्य)"
  },

  "Latest income-tax assessment or tax return documents (where applicable, for family income verification)": {
    Telugu: "తాజా ఆదాయపు పన్ను అసెస్‌మెంట్ లేదా పన్ను రిటర్న్ పత్రాలు (కుటుంబ ఆదాయ ధృవీకరణ కోసం వర్తించే సందర్భాల్లో)",
    Hindi: "नवीनतम आयकर आकलन या टैक्स रिटर्न दस्तावेज़ (परिवार की आय के सत्यापन के लिए जहाँ लागू हो)"
  },

  "Bank passbook copy of a nationalised bank (mandatory: for scholarship payment details)": {
    Telugu: "జాతీయ బ్యాంకు పాస్‌బుక్ నకలు (స్కాలర్‌షిప్ చెల్లింపుల వివరాల కోసం తప్పనిసరి)",
    Hindi: "राष्ट्रीयकृत बैंक की पासबुक की प्रति (छात्रवृत्ति भुगतान के विवरण के लिए अनिवार्य)"
  },

  "Recent passport-size photograph (mandatory: for application registration)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (దరఖాస్తు నమోదు కోసం తప్పనిసరి)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (आवेदन पंजीकरण के लिए अनिवार्य)"
  },

  "Self-declaration regarding only one eligible child per family and one-time benefit (where required by the application)": {
    Telugu: "ప్రతి కుటుంబం నుండి ఒక అర్హత కలిగిన సంతానానికి మాత్రమే మరియు ఒక్కసారి మాత్రమే ప్రయోజనం పొందినట్లు స్వీయ ప్రకటన (దరఖాస్తులో అవసరమైనప్పుడు)",
    Hindi: "प्रति परिवार केवल एक पात्र संतान और एक बार ही लाभ प्राप्त करने संबंधी स्व-घोषणा (आवेदन में जहाँ आवश्यक हो)"
  },

  "Any additional certificates or documents requested by the BC Welfare Department during certificate verification": {
    Telugu: "ధృవీకరణ పత్రాల పరిశీలన సమయంలో BC సంక్షేమ శాఖ కోరే ఏవైనా అదనపు ధృవీకరణ పత్రాలు లేదా పత్రాలు",
    Hindi: "प्रमाण पत्रों के सत्यापन के दौरान BC कल्याण विभाग द्वारा माँगे गए कोई भी अतिरिक्त प्रमाण पत्र या दस्तावेज़"
  },
    // Scheme 11: Pradhan Mantri Awas Yojana - Gramin

  "Bank or post office savings account details (mandatory)": {
    Telugu: "బ్యాంకు లేదా పోస్టాఫీస్ పొదుపు ఖాతా వివరాలు (తప్పనిసరి)",
    Hindi: "बैंक या डाकघर बचत खाते का विवरण (अनिवार्य)"
  },

  "Nominee name and details (mandatory)": {
    Telugu: "నామినీ పేరు మరియు వివరాలు (తప్పనిసరి)",
    Hindi: "नामांकित व्यक्ति का नाम और विवरण (अनिवार्य)"
  },

  "MGNREGA Job Card number (mandatory)": {
    Telugu: "MGNREGA జాబ్ కార్డు నంబర్ (తప్పనిసరి)",
    Hindi: "MGNREGA जॉब कार्ड नंबर (अनिवार्य)"
  },

  "Aadhaar number (with the beneficiary's consent, for identity verification and seeding on AwaasSoft)": {
    Telugu: "ఆధార్ నంబర్ (లబ్ధిదారుడి సమ్మతితో, గుర్తింపు ధృవీకరణ మరియు AwaasSoft‌లో అనుసంధానం కోసం)",
    Hindi: "आधार नंबर (लाभार्थी की सहमति से, पहचान सत्यापन और AwaasSoft पर लिंक करने के लिए)"
  },

  "Mobile number (where available)": {
    Telugu: "మొబైల్ నంబర్ (అందుబాటులో ఉన్నప్పుడు)",
    Hindi: "मोबाइल नंबर (जहाँ उपलब्ध हो)"
  },

  "Beneficiary photograph (captured during the official registration or survey process)": {
    Telugu: "లబ్ధిదారుడి ఫోటో (అధికారిక నమోదు లేదా సర్వే ప్రక్రియ సమయంలో తీసినది)",
    Hindi: "लाभार्थी की फोटो (आधिकारिक पंजीकरण या सर्वेक्षण प्रक्रिया के दौरान ली गई)"
  },

  "Proposed house-site and land details (recorded during the sanction process)": {
    Telugu: "ప్రతిపాదిత ఇంటి స్థలం మరియు భూమి వివరాలు (మంజూరు ప్రక్రియ సమయంలో నమోదు చేసేవి)",
    Hindi: "प्रस्तावित आवास स्थल और भूमि का विवरण (स्वीकृति प्रक्रिया के दौरान दर्ज किया जाता है)"
  },

  "Land allotment or ownership details (conditional: State procedures apply, particularly for landless beneficiaries)": {
    Telugu: "భూమి కేటాయింపు లేదా యాజమాన్య వివరాలు (రాష్ట్ర విధానాలకు అనుగుణంగా వర్తిస్తాయి; ముఖ్యంగా భూమిలేని లబ్ధిదారులకు)",
    Hindi: "भूमि आवंटन या स्वामित्व का विवरण (राज्य की प्रक्रियाओं के अनुसार लागू; विशेष रूप से भूमिहीन लाभार्थियों के लिए)"
  },
    // Scheme 7: Pradhan Mantri Fasal Bima Yojana

  "Aadhaar card or Aadhaar enrolment ID (for identity verification as applicable)": {
    Telugu: "ఆధార్ కార్డు లేదా ఆధార్ నమోదు ఐడీ (వర్తించే సందర్భాల్లో గుర్తింపు ధృవీకరణ కోసం)",
    Hindi: "आधार कार्ड या आधार नामांकन आईडी (जहाँ लागू हो, पहचान सत्यापन के लिए)"
  },

  "Bank passbook or bank account details": {
    Telugu: "బ్యాంకు పాస్‌బుక్ లేదా బ్యాంకు ఖాతా వివరాలు",
    Hindi: "बैंक पासबुक या बैंक खाते का विवरण"
  },

  "Land ownership records such as Record of Rights (RoR) or Land Possession Certificate (LPC)": {
    Telugu: "హక్కుల రికార్డు (RoR) లేదా భూమి స్వాధీన ధృవీకరణ పత్రం (LPC) వంటి భూమి యాజమాన్య రికార్డులు",
    Hindi: "अधिकार अभिलेख (RoR) या भूमि कब्जा प्रमाण पत्र (LPC) जैसे भूमि स्वामित्व रिकॉर्ड"
  },

  "Land lease, tenancy or cultivation agreement (conditional: for tenant farmers and sharecroppers, as accepted by the State Government)": {
    Telugu: "భూమి లీజు, కౌలు లేదా సాగు ఒప్పందం (రాష్ట్ర ప్రభుత్వం ఆమోదించిన మేరకు కౌలు రైతులు మరియు భాగస్వామ్య సాగుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "भूमि पट्टा, किरायेदारी या खेती का समझौता (राज्य सरकार द्वारा स्वीकार किए जाने के अनुसार केवल किरायेदार किसानों और बटाईदारों के लिए लागू)"
  },

  "Crop sowing certificate or self-declaration of intent to sow the proposed notified crop (as required by the State notification)": {
    Telugu: "పంట సాగు ధృవీకరణ పత్రం లేదా నోటిఫై చేసిన ప్రతిపాదిత పంటను సాగు చేయాలనే స్వీయ ప్రకటన (రాష్ట్ర నోటిఫికేషన్ ప్రకారం అవసరమైనప్పుడు)",
    Hindi: "फसल बुवाई प्रमाण पत्र या अधिसूचित प्रस्तावित फसल बोने के इरादे की स्व-घोषणा (राज्य अधिसूचना के अनुसार आवश्यक होने पर)"
  },

  "Completed PM Fasal Bima Yojana insurance proposal or application form": {
    Telugu: "పూర్తి చేసిన ప్రధానమంత్రి ఫసల్ బీమా యోజన బీమా ప్రతిపాదన లేదా దరఖాస్తు ఫారం",
    Hindi: "भरा हुआ प्रधानमंत्री फसल बीमा योजना बीमा प्रस्ताव या आवेदन पत्र"
  },

  "Mobile number (required for applicable online or CSC enrolment and Aadhaar-based authentication)": {
    Telugu: "మొబైల్ నంబర్ (వర్తించే ఆన్‌లైన్ లేదా CSC నమోదు మరియు ఆధార్ ఆధారిత ధృవీకరణ కోసం అవసరం)",
    Hindi: "मोबाइल नंबर (जहाँ लागू हो, ऑनलाइन या CSC पंजीकरण और आधार आधारित प्रमाणीकरण के लिए आवश्यक)"
  },
    // Scheme 22: PM POSHAN

  "No separate beneficiary application or document checklist is prescribed for PM POSHAN (official scheme guidelines)": {
    Telugu: "PM POSHAN కోసం ప్రత్యేక లబ్ధిదారుల దరఖాస్తు లేదా పత్రాల జాబితా నిర్దేశించబడలేదు (అధికారిక పథక మార్గదర్శకాల ప్రకారం)",
    Hindi: "PM POSHAN के लिए अलग से कोई लाभार्थी आवेदन या दस्तावेज़ों की सूची निर्धारित नहीं है (आधिकारिक योजना दिशानिर्देशों के अनुसार)"
  },

  "Student's school admission or enrolment record (maintained and verified by the eligible school)": {
    Telugu: "విద్యార్థి పాఠశాల ప్రవేశం లేదా నమోదు రికార్డు (అర్హత కలిగిన పాఠశాల నిర్వహించి ధృవీకరించేది)",
    Hindi: "विद्यार्थी के स्कूल में प्रवेश या नामांकन का रिकॉर्ड (पात्र स्कूल द्वारा रखा और सत्यापित किया जाता है)"
  },

  "Student's class and attendance details (maintained by the school for scheme implementation)": {
    Telugu: "విద్యార్థి తరగతి మరియు హాజరు వివరాలు (పథకం అమలు కోసం పాఠశాల నిర్వహించేవి)",
    Hindi: "विद्यार्थी की कक्षा और उपस्थिति का विवरण (योजना के कार्यान्वयन के लिए स्कूल द्वारा रखा जाता है)"
  },

  "Additional school admission records (conditional: only if required by the school under applicable admission rules)": {
    Telugu: "అదనపు పాఠశాల ప్రవేశ రికార్డులు (వర్తించే ప్రవేశ నియమాల ప్రకారం పాఠశాల కోరినప్పుడు మాత్రమే అవసరం)",
    Hindi: "अतिरिक्त स्कूल प्रवेश रिकॉर्ड (लागू प्रवेश नियमों के तहत स्कूल द्वारा माँगे जाने पर ही आवश्यक)"
  },
    // Scheme 3: PM SVANidhi

  "Certificate of Vending (CoV), Identity Card or Letter of Recommendation (LoR) issued by ULB/TVC": {
    Telugu: "ULB/TVC ద్వారా జారీ చేసిన విక్రయ ధృవీకరణ పత్రం (CoV), గుర్తింపు కార్డు లేదా సిఫార్సు లేఖ (LoR)",
    Hindi: "ULB/TVC द्वारा जारी विक्रय प्रमाण पत्र (CoV), पहचान पत्र या अनुशंसा पत्र (LoR)"
  },

  "Aadhaar Card": {
    Telugu: "ఆధార్ కార్డు",
    Hindi: "आधार कार्ड"
  },

  "Voter Identity Card (only for eligible vendors from Assam and Meghalaya who do not have Aadhaar)": {
    Telugu: "ఓటరు గుర్తింపు కార్డు (ఆధార్ లేని అస్సాం మరియు మేఘాలయ రాష్ట్రాలకు చెందిన అర్హులైన వీధి వ్యాపారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "मतदाता पहचान पत्र (केवल असम और मेघालय के उन पात्र विक्रेताओं के लिए जिनके पास आधार नहीं है)"
  },

  "Savings Bank Account Passbook or Bank Statement": {
    Telugu: "పొదుపు బ్యాంకు ఖాతా పాస్‌బుక్ లేదా బ్యాంకు స్టేట్‌మెంట్",
    Hindi: "बचत बैंक खाते की पासबुक या बैंक स्टेटमेंट"
  },

  "Valid and unique UPI ID linked to the applicant's bank account": {
    Telugu: "దరఖాస్తుదారుడి బ్యాంకు ఖాతాతో అనుసంధానించిన చెల్లుబాటు అయ్యే ప్రత్యేక UPI ID",
    Hindi: "आवेदक के बैंक खाते से जुड़ी वैध और विशिष्ट UPI ID"
  },
    // Scheme 10: PM Vishwakarma

  "Aadhaar card or Aadhaar number (mandatory for identity verification and authentication)": {
    Telugu: "ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (గుర్తింపు ధృవీకరణ మరియు ప్రామాణీకరణ కోసం తప్పనిసరి)",
    Hindi: "आधार कार्ड या आधार नंबर (पहचान सत्यापन और प्रमाणीकरण के लिए अनिवार्य)"
  },

  "Mobile number (mandatory for registration and OTP verification where Aadhaar-linked)": {
    Telugu: "మొబైల్ నంబర్ (నమోదు మరియు ఆధార్‌తో అనుసంధానించినప్పుడు OTP ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "मोबाइल नंबर (पंजीकरण और आधार से लिंक होने पर OTP सत्यापन के लिए अनिवार्य)"
  },

  "Aadhaar-seeded bank account details (mandatory; CSC assistance is available to open an account if the applicant does not have one)": {
    Telugu: "ఆధార్‌తో అనుసంధానించిన బ్యాంకు ఖాతా వివరాలు (తప్పనిసరి; దరఖాస్తుదారుడికి ఖాతా లేకపోతే ఖాతా తెరవడానికి CSC సహాయం అందుబాటులో ఉంటుంది)",
    Hindi: "आधार से जुड़े बैंक खाते का विवरण (अनिवार्य; यदि आवेदक के पास खाता नहीं है, तो खाता खोलने के लिए CSC की सहायता उपलब्ध है)"
  },

  "Ration card (mandatory for family details)": {
    Telugu: "రేషన్ కార్డు (కుటుంబ వివరాల కోసం తప్పనిసరి)",
    Hindi: "राशन कार्ड (परिवार के विवरण के लिए अनिवार्य)"
  },

  "Aadhaar numbers of all family members (conditional: required if the applicant does not have a ration card)": {
    Telugu: "కుటుంబ సభ్యులందరి ఆధార్ నంబర్లు (దరఖాస్తుదారుడి వద్ద రేషన్ కార్డు లేనప్పుడు మాత్రమే అవసరం)",
    Hindi: "परिवार के सभी सदस्यों के आधार नंबर (केवल तब आवश्यक जब आवेदक के पास राशन कार्ड न हो)"
  },

  "Details of the traditional trade or occupation under which the applicant seeks registration": {
    Telugu: "దరఖాస్తుదారుడు నమోదు చేసుకోవాలనుకుంటున్న సంప్రదాయ వృత్తి లేదా పనికి సంబంధించిన వివరాలు",
    Hindi: "उस पारंपरिक व्यापार या व्यवसाय का विवरण जिसके अंतर्गत आवेदक पंजीकरण कराना चाहता है"
  },

  "Additional documents or information (if requested by the Ministry of MSME during verification)": {
    Telugu: "ధృవీకరణ సమయంలో MSME మంత్రిత్వ శాఖ కోరిన అదనపు పత్రాలు లేదా సమాచారం (అవసరమైనప్పుడు మాత్రమే)",
    Hindi: "सत्यापन के दौरान MSME मंत्रालय द्वारा माँगे गए अतिरिक्त दस्तावेज़ या जानकारी (यदि आवश्यक हो)"
  },
    // Scheme 27: Pradhan Mantri Gram Sadak Yojana

  "No individual beneficiary application or personal document checklist is prescribed for PMGSY (rural road infrastructure programme)": {
    Telugu: "PMGSY (గ్రామీణ రహదారి మౌలిక సదుపాయాల కార్యక్రమం) కోసం వ్యక్తిగత లబ్ధిదారుల దరఖాస్తు లేదా వ్యక్తిగత పత్రాల జాబితా నిర్దేశించబడలేదు",
    Hindi: "PMGSY (ग्रामीण सड़क अवसंरचना कार्यक्रम) के लिए व्यक्तिगत लाभार्थी आवेदन या व्यक्तिगत दस्तावेज़ों की सूची निर्धारित नहीं है"
  },

  "Gram Panchayat or Gram Sabha meeting minutes (government project record for community consultation and road alignment approval)": {
    Telugu: "గ్రామ పంచాయతీ లేదా గ్రామసభ సమావేశ తీర్మానాలు (ప్రజల సంప్రదింపులు మరియు రహదారి మార్గం ఆమోదానికి సంబంధించిన ప్రభుత్వ ప్రాజెక్టు రికార్డు)",
    Hindi: "ग्राम पंचायत या ग्राम सभा की बैठक का कार्यवृत्त (सामुदायिक परामर्श और सड़क मार्ग की मंजूरी से संबंधित सरकारी परियोजना रिकॉर्ड)"
  },

  "Detailed Project Report (DPR) (prepared by the government Programme Implementation Unit)": {
    Telugu: "వివరణాత్మక ప్రాజెక్టు నివేదిక (DPR) (ప్రభుత్వ కార్యక్రమ అమలు విభాగం తయారు చేసేది)",
    Hindi: "विस्तृत परियोजना रिपोर्ट (DPR) (सरकारी कार्यक्रम कार्यान्वयन इकाई द्वारा तैयार की जाती है)"
  },

  "Land availability certificate (provided by the State Government for proposed road works)": {
    Telugu: "భూమి లభ్యత ధృవీకరణ పత్రం (ప్రతిపాదిత రహదారి పనుల కోసం రాష్ట్ర ప్రభుత్వం అందించేది)",
    Hindi: "भूमि उपलब्धता प्रमाण पत्र (प्रस्तावित सड़क कार्यों के लिए राज्य सरकार द्वारा प्रदान किया जाता है)"
  },

  "Transect walk records and photographs (prepared during road alignment consultation)": {
    Telugu: "ట్రాన్సెక్ట్ వాక్ రికార్డులు మరియు ఫోటోలు (రహదారి మార్గంపై సంప్రదింపుల సమయంలో సిద్ధం చేసేవి)",
    Hindi: "ट्रांसेक्ट वॉक के रिकॉर्ड और तस्वीरें (सड़क मार्ग पर परामर्श के दौरान तैयार की जाती हैं)"
  },

  "Road alignment and habitation details (recorded in the project proposal)": {
    Telugu: "రహదారి మార్గం మరియు నివాస ప్రాంతాల వివరాలు (ప్రాజెక్టు ప్రతిపాదనలో నమోదు చేసేవి)",
    Hindi: "सड़क मार्ग और बस्तियों का विवरण (परियोजना प्रस्ताव में दर्ज किया जाता है)"
  },

  "District Panchayat-approved road proposal (part of the official selection process)": {
    Telugu: "జిల్లా పంచాయతీ ఆమోదించిన రహదారి ప్రతిపాదన (అధికారిక ఎంపిక ప్రక్రియలో భాగం)",
    Hindi: "जिला पंचायत द्वारा अनुमोदित सड़क प्रस्ताव (आधिकारिक चयन प्रक्रिया का हिस्सा)"
  },
    // Scheme 2: Pradhan Mantri Jan Dhan Yojana

  "Aadhaar card or applicable officially valid identity document": {
    Telugu: "ఆధార్ కార్డు లేదా వర్తించే అధికారికంగా చెల్లుబాటు అయ్యే గుర్తింపు పత్రం",
    Hindi: "आधार कार्ड या लागू आधिकारिक रूप से मान्य पहचान दस्तावेज़"
  },

  "Voter ID, PAN card or ration card (as applicable for identity verification)": {
    Telugu: "ఓటరు ఐడీ, PAN కార్డు లేదా రేషన్ కార్డు (గుర్తింపు ధృవీకరణ కోసం వర్తించే పత్రం)",
    Hindi: "मतदाता पहचान पत्र, PAN कार्ड या राशन कार्ड (पहचान सत्यापन के लिए लागू दस्तावेज़)"
  },

  "Address proof (if required under bank KYC rules)": {
    Telugu: "చిరునామా ధృవీకరణ పత్రం (బ్యాంకు KYC నిబంధనల ప్రకారం అవసరమైనప్పుడు)",
    Hindi: "पते का प्रमाण (बैंक के KYC नियमों के अनुसार जहाँ आवश्यक हो)"
  },

  "Passport-size photograph (if required by the bank)": {
    Telugu: "పాస్‌పోర్ట్ సైజు ఫోటో (బ్యాంకు కోరినప్పుడు)",
    Hindi: "पासपोर्ट आकार की फोटो (बैंक द्वारा माँगे जाने पर)"
  },

  "Completed and signed PMJDY account-opening form": {
    Telugu: "పూర్తి చేసి సంతకం చేసిన PMJDY ఖాతా ప్రారంభ దరఖాస్తు ఫారం",
    Hindi: "भरा हुआ और हस्ताक्षरित PMJDY खाता खोलने का आवेदन पत्र"
  },
    // Scheme 29: Pradhan Mantri Jeevan Jyoti Bima Yojana

  "Savings bank or post-office account details (mandatory; only one eligible account can be used for enrolment)": {
    Telugu: "పొదుపు బ్యాంకు లేదా పోస్టాఫీస్ ఖాతా వివరాలు (తప్పనిసరి; నమోదు కోసం ఒక అర్హత కలిగిన ఖాతాను మాత్రమే ఉపయోగించవచ్చు)",
    Hindi: "बचत बैंक या डाकघर खाते का विवरण (अनिवार्य; नामांकन के लिए केवल एक पात्र खाते का उपयोग किया जा सकता है)"
  },

  "Completed PMJJBY Consent-cum-Declaration or Enrolment Form (mandatory)": {
    Telugu: "పూర్తి చేసిన PMJJBY సమ్మతి మరియు ప్రకటన లేదా నమోదు దరఖాస్తు ఫారం (తప్పనిసరి)",
    Hindi: "भरा हुआ PMJJBY सहमति-सह-घोषणा या नामांकन फॉर्म (अनिवार्य)"
  },

  "Valid KYC identity proof (one accepted document: Aadhaar card, Voter ID, MGNREGA card, Driving Licence, PAN card or Passport)": {
    Telugu: "చెల్లుబాటు అయ్యే KYC గుర్తింపు రుజువు (ఆమోదించిన పత్రాల్లో ఏదో ఒకటి: ఆధార్ కార్డు, ఓటర్ ఐడీ, MGNREGA కార్డు, డ్రైవింగ్ లైసెన్స్, PAN కార్డు లేదా పాస్‌పోర్ట్)",
    Hindi: "वैध KYC पहचान प्रमाण (स्वीकृत दस्तावेज़ों में से कोई एक: आधार कार्ड, मतदाता पहचान पत्र, MGNREGA कार्ड, ड्राइविंग लाइसेंस, PAN कार्ड या पासपोर्ट)"
  },

  "Date-of-birth details as per accepted KYC records (mandatory for age eligibility verification)": {
    Telugu: "ఆమోదించిన KYC రికార్డుల ప్రకారం పుట్టిన తేదీ వివరాలు (వయస్సు అర్హతను నిర్ధారించడానికి తప్పనిసరి)",
    Hindi: "स्वीकृत KYC रिकॉर्ड के अनुसार जन्म तिथि का विवरण (आयु पात्रता सत्यापन के लिए अनिवार्य)"
  },

  "Nominee name, address, date of birth and relationship details (for nomination)": {
    Telugu: "నామినీ పేరు, చిరునామా, పుట్టిన తేదీ మరియు సంబంధ వివరాలు (నామినేషన్ కోసం)",
    Hindi: "नामांकित व्यक्ति का नाम, पता, जन्म तिथि और संबंध का विवरण (नामांकन के लिए)"
  },

  "Guardian or appointee details (conditional: if the nominee is a minor)": {
    Telugu: "సంరక్షకుడు లేదా నియమిత వ్యక్తి వివరాలు (నామినీ మైనర్ అయినప్పుడు మాత్రమే వర్తిస్తాయి)",
    Hindi: "अभिभावक या नियुक्त व्यक्ति का विवरण (केवल तब लागू जब नामांकित व्यक्ति नाबालिग हो)"
  },

  "Mobile number and contact details (for communication and enrolment records)": {
    Telugu: "మొబైల్ నంబర్ మరియు సంప్రదింపు వివరాలు (సమాచార మార్పిడి మరియు నమోదు రికార్డుల కోసం)",
    Hindi: "मोबाइल नंबर और संपर्क विवरण (संचार और नामांकन रिकॉर्ड के लिए)"
  },

  "IFSC code and bank or post-office account details (required for account identification and premium auto-debit)": {
    Telugu: "IFSC కోడ్ మరియు బ్యాంకు లేదా పోస్టాఫీస్ ఖాతా వివరాలు (ఖాతా గుర్తింపు మరియు ప్రీమియం ఆటో-డెబిట్ కోసం అవసరం)",
    Hindi: "IFSC कोड और बैंक या डाकघर खाते का विवरण (खाता पहचान और प्रीमियम ऑटो-डेबिट के लिए आवश्यक)"
  },

  "PAN number (optional, if available)": {
    Telugu: "PAN నంబర్ (అందుబాటులో ఉంటే ఐచ్ఛికం)",
    Hindi: "PAN नंबर (उपलब्ध होने पर वैकल्पिक)"
  },

  "Aadhaar number (where available; not a separate universal document requirement)": {
    Telugu: "ఆధార్ నంబర్ (అందుబాటులో ఉన్నప్పుడు; అందరికీ ప్రత్యేక పత్రంగా తప్పనిసరి కాదు)",
    Hindi: "आधार नंबर (जहाँ उपलब्ध हो; सभी के लिए अलग से अनिवार्य दस्तावेज़ नहीं है)"
  },
    // Scheme 23: Pradhan Mantri Krishi Sinchayee Yojana

  "Aadhaar card (required for farmer identification and registration)": {
    Telugu: "ఆధార్ కార్డు (రైతు గుర్తింపు మరియు నమోదు కోసం అవసరం)",
    Hindi: "आधार कार्ड (किसान की पहचान और पंजीकरण के लिए आवश्यक)"
  },

  "Land ownership records such as Farmer 1B document or other accepted land records": {
    Telugu: "రైతు 1B పత్రం లేదా ఇతర ఆమోదించిన భూమి రికార్డుల వంటి భూమి యాజమాన్య పత్రాలు",
    Hindi: "किसान 1B दस्तावेज़ या अन्य स्वीकृत भूमि रिकॉर्ड जैसे भूमि स्वामित्व अभिलेख"
  },

  "Ration card or other accepted photo identity proof": {
    Telugu: "రేషన్ కార్డు లేదా ఇతర ఆమోదించిన ఫోటో గుర్తింపు పత్రం",
    Hindi: "राशन कार्ड या अन्य स्वीकृत फोटो पहचान प्रमाण"
  },

  "Recent farmer photograph": {
    Telugu: "రైతు ఇటీవల తీసుకున్న ఫోటో",
    Hindi: "किसान की हाल ही में खींची गई फोटो"
  },

  "Caste certificate (conditional: for SC/ST/BC farmers, where applicable under Telangana registration instructions)": {
    Telugu: "కుల ధృవీకరణ పత్రం (తెలంగాణ నమోదు సూచనల ప్రకారం వర్తించే సందర్భాల్లో SC/ST/BC రైతులకు మాత్రమే అవసరం)",
    Hindi: "जाति प्रमाण पत्र (तेलंगाना पंजीकरण निर्देशों के अनुसार जहाँ लागू हो, केवल SC/ST/BC किसानों के लिए आवश्यक)"
  },

  "Soil and water analysis report (conditional: for cultivation-related components where required)": {
    Telugu: "నేల మరియు నీటి విశ్లేషణ నివేదిక (సాగుకు సంబంధించిన భాగాల్లో అవసరమైనప్పుడు మాత్రమే వర్తిస్తుంది)",
    Hindi: "मिट्टी और पानी की जाँच रिपोर्ट (खेती से संबंधित घटकों के लिए जहाँ आवश्यक हो, वहीं लागू)"
  },

  "Consent letter from other shareholders of the water source (conditional: where the water source is jointly owned)": {
    Telugu: "నీటి వనరులో ఇతర భాగస్వాముల సమ్మతి పత్రం (నీటి వనరు ఉమ్మడి యాజమాన్యంలో ఉన్నప్పుడు మాత్రమే వర్తిస్తుంది)",
    Hindi: "जल स्रोत के अन्य हिस्सेदारों का सहमति पत्र (केवल तब लागू जब जल स्रोत का संयुक्त स्वामित्व हो)"
  },

  "Aadhaar-seeded, DBT-enabled bank account details (where financial assistance is transferred directly)": {
    Telugu: "ఆధార్‌తో అనుసంధానించిన, DBT సదుపాయం ఉన్న బ్యాంకు ఖాతా వివరాలు (ఆర్థిక సహాయం నేరుగా బదిలీ చేసే సందర్భాల్లో)",
    Hindi: "आधार से जुड़ा और DBT-सक्षम बैंक खाते का विवरण (जहाँ वित्तीय सहायता सीधे हस्तांतरित की जाती है)"
  },

  "Survey number, land extent and crop details (required information for applicable land-based interventions)": {
    Telugu: "సర్వే నంబర్, భూమి విస్తీర్ణం మరియు పంట వివరాలు (వర్తించే భూమి ఆధారిత కార్యక్రమాల కోసం అవసరమైన సమాచారం)",
    Hindi: "सर्वेक्षण संख्या, भूमि का क्षेत्रफल और फसल का विवरण (लागू भूमि-आधारित गतिविधियों के लिए आवश्यक जानकारी)"
  },
    // Scheme 6: Pradhan Mantri MUDRA Yojana

  "Completed MUDRA loan application form provided by the lending institution": {
    Telugu: "రుణం ఇచ్చే ఆర్థిక సంస్థ అందించిన పూర్తి చేసిన MUDRA రుణ దరఖాస్తు ఫారం",
    Hindi: "ऋण देने वाली वित्तीय संस्था द्वारा प्रदान किया गया भरा हुआ MUDRA ऋण आवेदन फॉर्म"
  },

  "Applicant identity proof and address proof (as required by lender KYC rules)": {
    Telugu: "దరఖాస్తుదారుడి గుర్తింపు రుజువు మరియు చిరునామా ధృవీకరణ పత్రం (రుణదాత KYC నిబంధనల ప్రకారం అవసరమైనవి)",
    Hindi: "आवेदक का पहचान प्रमाण और पते का प्रमाण (ऋणदाता के KYC नियमों के अनुसार आवश्यक)"
  },

  "Applicant bank account details": {
    Telugu: "దరఖాస్తుదారుడి బ్యాంకు ఖాతా వివరాలు",
    Hindi: "आवेदक के बैंक खाते का विवरण"
  },

  "Business address and business activity proof (where applicable)": {
    Telugu: "వ్యాపార చిరునామా మరియు వ్యాపార కార్యకలాపాలకు సంబంధించిన రుజువు (వర్తించే సందర్భాల్లో)",
    Hindi: "व्यवसाय का पता और व्यावसायिक गतिविधि का प्रमाण (जहाँ लागू हो)"
  },

  "Business plan or project report (where required by the loan category or lender)": {
    Telugu: "వ్యాపార ప్రణాళిక లేదా ప్రాజెక్టు నివేదిక (రుణ కేటగిరీ లేదా రుణదాత కోరినప్పుడు)",
    Hindi: "व्यवसाय योजना या परियोजना रिपोर्ट (ऋण श्रेणी या ऋणदाता द्वारा माँगे जाने पर)"
  },

  "Financial statements or income details (where required by the lender)": {
    Telugu: "ఆర్థిక నివేదికలు లేదా ఆదాయ వివరాలు (రుణదాత కోరినప్పుడు)",
    Hindi: "वित्तीय विवरण या आय का विवरण (ऋणदाता द्वारा माँगे जाने पर)"
  },

  "Category or business registration certificates (where applicable)": {
    Telugu: "వర్గానికి సంబంధించిన లేదా వ్యాపార నమోదు ధృవీకరణ పత్రాలు (వర్తించే సందర్భాల్లో)",
    Hindi: "श्रेणी या व्यवसाय पंजीकरण प्रमाण पत्र (जहाँ लागू हो)"
  },
    // Scheme 30: Pradhan Mantri Matru Vandana Yojana

  "Beneficiary's Aadhaar card or Aadhaar number (mandatory for enrolment, subject to applicable rules)": {
    Telugu: "లబ్ధిదారురాలి ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (వర్తించే నిబంధనలకు లోబడి నమోదు కోసం తప్పనిసరి)",
    Hindi: "लाभार्थी महिला का आधार कार्ड या आधार नंबर (लागू नियमों के अधीन पंजीकरण के लिए अनिवार्य)"
  },

  "Aadhaar-mapped bank or post-office account details (required for receiving benefits through DBT)": {
    Telugu: "DBT ద్వారా ప్రయోజనాలు పొందడానికి ఆధార్‌తో అనుసంధానించిన బ్యాంకు లేదా పోస్టాఫీస్ ఖాతా వివరాలు",
    Hindi: "DBT के माध्यम से लाभ प्राप्त करने के लिए आधार से जुड़ा बैंक या डाकघर खाते का विवरण"
  },

  "Mobile number and contact details (mandatory for registration and application updates)": {
    Telugu: "మొబైల్ నంబర్ మరియు సంప్రదింపు వివరాలు (నమోదు మరియు దరఖాస్తు సమాచారం కోసం తప్పనిసరి)",
    Hindi: "मोबाइल नंबर और संपर्क विवरण (पंजीकरण और आवेदन संबंधी अपडेट के लिए अनिवार्य)"
  },

  "Mother and Child Protection (MCP) Card or Reproductive and Child Health (RCH) card (required for pregnancy and health-service records)": {
    Telugu: "తల్లి మరియు శిశు సంరక్షణ (MCP) కార్డు లేదా పునరుత్పత్తి మరియు శిశు ఆరోగ్య (RCH) కార్డు (గర్భధారణ మరియు ఆరోగ్య సేవల రికార్డుల కోసం అవసరం)",
    Hindi: "मातृ एवं शिशु सुरक्षा (MCP) कार्ड या प्रजनन एवं बाल स्वास्थ्य (RCH) कार्ड (गर्भावस्था और स्वास्थ्य सेवाओं के रिकॉर्ड के लिए आवश्यक)"
  },

  "Any one valid eligibility proof: income certificate or proof of family income below ₹8 lakh per annum": {
    Telugu: "అర్హతను నిర్ధారించే చెల్లుబాటు అయ్యే ఏదైనా ఒక రుజువు: ఆదాయ ధృవీకరణ పత్రం లేదా కుటుంబ వార్షిక ఆదాయం ₹8 లక్షల కంటే తక్కువగా ఉందని తెలిపే రుజువు",
    Hindi: "पात्रता का कोई एक वैध प्रमाण: आय प्रमाण पत्र या परिवार की वार्षिक आय ₹8 लाख से कम होने का प्रमाण"
  },

  "MGNREGA Job Card": {
    Telugu: "MGNREGA జాబ్ కార్డు",
    Hindi: "MGNREGA जॉब कार्ड"
  },

  "e-Shram card": {
    Telugu: "ఈ-శ్రమ్ కార్డు",
    Hindi: "ई-श्रम कार्ड"
  },

  "PM-KISAN beneficiary proof": {
    Telugu: "PM-KISAN లబ్ధిదారురాలిగా ఉన్నట్లు రుజువు",
    Hindi: "PM-KISAN लाभार्थी होने का प्रमाण"
  },

  "PM-JAY card": {
    Telugu: "PM-JAY కార్డు",
    Hindi: "PM-JAY कार्ड"
  },

  "BPL ration card": {
    Telugu: "BPL రేషన్ కార్డు",
    Hindi: "BPL राशन कार्ड"
  },

  "NFSA ration card": {
    Telugu: "NFSA రేషన్ కార్డు",
    Hindi: "NFSA राशन कार्ड"
  },

  "SC/ST certificate": {
    Telugu: "SC/ST కుల ధృవీకరణ పత్రం",
    Hindi: "SC/ST जाति प्रमाण पत्र"
  },

  "disability certificate": {
    Telugu: "వైకల్య ధృవీకరణ పత్రం",
    Hindi: "दिव्यांगता प्रमाण पत्र"
  },

  "or proof of eligible AWW/AWH/ASHA status": {
    Telugu: "లేదా అర్హత కలిగిన అంగన్‌వాడీ కార్యకర్త (AWW), అంగన్‌వాడీ సహాయకురాలు (AWH) లేదా ఆశా కార్యకర్త (ASHA) హోదాకు సంబంధించిన రుజువు",
    Hindi: "या पात्र आंगनवाड़ी कार्यकर्ता (AWW), आंगनवाड़ी सहायिका (AWH) या आशा कार्यकर्ता (ASHA) होने का प्रमाण"
  },

  "Last Menstrual Period (LMP) date and pregnancy registration details (required for eligibility and benefit processing)": {
    Telugu: "చివరి రుతుస్రావం (LMP) తేదీ మరియు గర్భధారణ నమోదు వివరాలు (అర్హత మరియు ప్రయోజనాల ప్రక్రియ కోసం అవసరం)",
    Hindi: "अंतिम मासिक धर्म (LMP) की तारीख और गर्भावस्था पंजीकरण का विवरण (पात्रता और लाभ प्रक्रिया के लिए आवश्यक)"
  },

  "Antenatal Check-up (ANC) details recorded in the MCP/RCH card (required for applicable instalments)": {
    Telugu: "MCP/RCH కార్డులో నమోదు చేసిన ప్రసవానికి ముందు వైద్య పరీక్షల (ANC) వివరాలు (వర్తించే విడతల ప్రయోజనాల కోసం అవసరం)",
    Hindi: "MCP/RCH कार्ड में दर्ज प्रसवपूर्व जाँच (ANC) का विवरण (लागू किस्तों के लाभ के लिए आवश्यक)"
  },

  "Completed PMMVY application or claim form and beneficiary undertaking (as applicable)": {
    Telugu: "పూర్తి చేసిన PMMVY దరఖాస్తు లేదా క్లెయిమ్ ఫారం మరియు లబ్ధిదారురాలి హామీ పత్రం (వర్తించే సందర్భాల్లో)",
    Hindi: "भरा हुआ PMMVY आवेदन या दावा फॉर्म और लाभार्थी का स्व-घोषणा पत्र (जहाँ लागू हो)"
  },

  "Childbirth registration certificate (conditional: required for the post-delivery benefit claim)": {
    Telugu: "ప్రసవ నమోదు ధృవీకరణ పత్రం (ప్రసవానంతర ప్రయోజనాల క్లెయిమ్ కోసం మాత్రమే అవసరం)",
    Hindi: "प्रसव पंजीकरण प्रमाण पत्र (केवल प्रसव के बाद मिलने वाले लाभ के दावे के लिए आवश्यक)"
  },

  "Child immunisation records (conditional: required for the applicable post-delivery benefit claim)": {
    Telugu: "శిశువు టీకాల రికార్డులు (వర్తించే ప్రసవానంతర ప్రయోజనాల క్లెయిమ్ కోసం మాత్రమే అవసరం)",
    Hindi: "बच्चे के टीकाकरण के रिकॉर्ड (लागू प्रसवोत्तर लाभ के दावे के लिए ही आवश्यक)"
  },

  "Husband's Aadhaar card (not mandatory under PMMVY 2.0)": {
    Telugu: "భర్త ఆధార్ కార్డు (PMMVY 2.0 కింద తప్పనిసరి కాదు)",
    Hindi: "पति का आधार कार्ड (PMMVY 2.0 के तहत अनिवार्य नहीं है)"
  },
    // Scheme 24: Pradhan Mantri Matsya Sampada Yojana

  "Government-issued identity proof (as accepted by the State Fisheries Department)": {
    Telugu: "ప్రభుత్వం జారీ చేసిన గుర్తింపు పత్రం (రాష్ట్ర మత్స్యశాఖ ఆమోదించిన పత్రం)",
    Hindi: "सरकार द्वारा जारी पहचान प्रमाण (राज्य मत्स्य विभाग द्वारा स्वीकृत दस्तावेज़)"
  },

  "Applicant's bank account details or bank passbook": {
    Telugu: "దరఖాస్తుదారుడి బ్యాంకు ఖాతా వివరాలు లేదా బ్యాంకు పాస్‌బుక్",
    Hindi: "आवेदक के बैंक खाते का विवरण या बैंक पासबुक"
  },

  "Recent passport-size photograph (where required by the application)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (దరఖాస్తులో అవసరమైనప్పుడు)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (आवेदन में जहाँ आवश्यक हो)"
  },

  "Detailed Project Report (DPR) or Self-Contained Proposal (SCP), as applicable to the activity": {
    Telugu: "వివరణాత్మక ప్రాజెక్టు నివేదిక (DPR) లేదా స్వతంత్ర ప్రాజెక్టు ప్రతిపాదన (SCP) (చేపట్టే కార్యకలాపానికి అనుగుణంగా)",
    Hindi: "विस्तृत परियोजना रिपोर्ट (DPR) या स्व-निहित प्रस्ताव (SCP) (संबंधित गतिविधि के अनुसार)"
  },

  "Land ownership records (conditional: for projects requiring land)": {
    Telugu: "భూమి యాజమాన్య రికార్డులు (భూమి అవసరమైన ప్రాజెక్టులకు మాత్రమే వర్తిస్తాయి)",
    Hindi: "भूमि स्वामित्व अभिलेख (केवल उन परियोजनाओं के लिए लागू जिनमें भूमि आवश्यक है)"
  },

  "Registered lease agreement (conditional: where leased land or a water body is used; minimum lease period depends on the activity)": {
    Telugu: "నమోదు చేసిన లీజు ఒప్పందం (లీజుకు తీసుకున్న భూమి లేదా నీటి వనరును ఉపయోగించినప్పుడు మాత్రమే వర్తిస్తుంది; కనీస లీజు కాలం కార్యకలాపాన్ని బట్టి ఉంటుంది)",
    Hindi: "पंजीकृत पट्टा समझौता (पट्टे पर ली गई भूमि या जल स्रोत का उपयोग करने पर ही लागू; न्यूनतम पट्टा अवधि गतिविधि पर निर्भर करती है)"
  },

  "Bank loan consent or declaration of own investment (where applicable to the project)": {
    Telugu: "బ్యాంకు రుణ సమ్మతి పత్రం లేదా స్వంత పెట్టుబడికి సంబంధించిన ప్రకటన (ప్రాజెక్టుకు వర్తించే సందర్భాల్లో)",
    Hindi: "बैंक ऋण की सहमति या स्वयं के निवेश की घोषणा (परियोजना पर लागू होने की स्थिति में)"
  },

  "Statutory permissions and licences (conditional: where required for the proposed activity)": {
    Telugu: "చట్టబద్ధమైన అనుమతులు మరియు లైసెన్సులు (ప్రతిపాదిత కార్యకలాపానికి అవసరమైనప్పుడు మాత్రమే వర్తిస్తాయి)",
    Hindi: "वैधानिक अनुमतियाँ और लाइसेंस (प्रस्तावित गतिविधि के लिए आवश्यक होने पर ही लागू)"
  },

  "SC/ST certificate (conditional: where applicable for category-based assistance)": {
    Telugu: "SC/ST కుల ధృవీకరణ పత్రం (కేటగిరీ ఆధారిత సహాయం వర్తించే సందర్భాల్లో మాత్రమే అవసరం)",
    Hindi: "SC/ST जाति प्रमाण पत्र (श्रेणी-आधारित सहायता लागू होने पर ही आवश्यक)"
  },

  "Group, cooperative, SHG or organisation registration documents (conditional: for group or institutional applicants)": {
    Telugu: "సమూహం, సహకార సంఘం, స్వయం సహాయక బృందం (SHG) లేదా సంస్థ నమోదు పత్రాలు (సమూహ లేదా సంస్థాగత దరఖాస్తుదారులకు మాత్రమే వర్తిస్తాయి)",
    Hindi: "समूह, सहकारी समिति, स्वयं सहायता समूह (SHG) या संगठन के पंजीकरण दस्तावेज़ (केवल समूह या संस्थागत आवेदकों के लिए लागू)"
  },
    // Scheme 26: Pradhan Mantri Shram Yogi Maandhan

  "Aadhaar card (mandatory)": {
    Telugu: "ఆధార్ కార్డు (తప్పనిసరి)",
    Hindi: "आधार कार्ड (अनिवार्य)"
  },

  "Savings bank or Jan Dhan account passbook (mandatory; showing account number and IFSC)": {
    Telugu: "పొదుపు బ్యాంకు లేదా జన్ ధన్ ఖాతా పాస్‌బుక్ (ఖాతా నంబర్ మరియు IFSC చూపించేది; తప్పనిసరి)",
    Hindi: "बचत बैंक या जन धन खाते की पासबुक (खाता संख्या और IFSC दर्शाने वाली; अनिवार्य)"
  },

  "Mobile number (required for enrolment and communication)": {
    Telugu: "మొబైల్ నంబర్ (నమోదు మరియు సమాచార మార్పిడి కోసం అవసరం)",
    Hindi: "मोबाइल नंबर (नामांकन और संचार के लिए आवश्यक)"
  },

  "Completed self-certified PM-SYM enrolment form (mandatory)": {
    Telugu: "పూర్తి చేసి స్వీయ ధృవీకరణ చేసిన PM-SYM నమోదు దరఖాస్తు ఫారం (తప్పనిసరి)",
    Hindi: "भरा हुआ और स्व-प्रमाणित PM-SYM नामांकन फॉर्म (अनिवार्य)"
  },

  "Signed auto-debit mandate form (mandatory for monthly contributions)": {
    Telugu: "సంతకం చేసిన ఆటో-డెబిట్ అనుమతి ఫారం (నెలవారీ చందాల కోసం తప్పనిసరి)",
    Hindi: "हस्ताक्षरित ऑटो-डेबिट अनुमति फॉर्म (मासिक अंशदान के लिए अनिवार्य)"
  },

  "First monthly contribution amount (paid in cash during CSC enrolment; not a document)": {
    Telugu: "మొదటి నెలవారీ చందా మొత్తం (CSC నమోదు సమయంలో నగదు రూపంలో చెల్లించేది; ఇది పత్రం కాదు)",
    Hindi: "पहले महीने के अंशदान की राशि (CSC नामांकन के दौरान नकद भुगतान की जाती है; यह कोई दस्तावेज़ नहीं है)"
  },

  "Spouse details (where applicable)": {
    Telugu: "భార్య లేదా భర్త వివరాలు (వర్తించే సందర్భాల్లో)",
    Hindi: "पति या पत्नी का विवरण (जहाँ लागू हो)"
  },

  "Nominee name and relationship details (for nomination)": {
    Telugu: "నామినీ పేరు మరియు సంబంధ వివరాలు (నామినేషన్ కోసం)",
    Hindi: "नामांकित व्यक्ति का नाम और संबंध का विवरण (नामांकन के लिए)"
  },

  "Date of birth and occupation details (recorded during enrolment and eligibility self-certification)": {
    Telugu: "పుట్టిన తేదీ మరియు వృత్తి వివరాలు (నమోదు మరియు అర్హత స్వీయ ధృవీకరణ సమయంలో నమోదు చేసేవి)",
    Hindi: "जन्म तिथि और व्यवसाय का विवरण (नामांकन और पात्रता के स्व-प्रमाणन के दौरान दर्ज किया जाता है)"
  },
    // Scheme 25: Pradhan Mantri Suraksha Bima Yojana

  "Savings bank or post office account details (mandatory)": {
    Telugu: "పొదుపు బ్యాంకు లేదా పోస్టాఫీస్ ఖాతా వివరాలు (తప్పనిసరి)",
    Hindi: "बचत बैंक या डाकघर खाते का विवरण (अनिवार्य)"
  },

  "Completed PMSBY Consent-cum-Declaration or enrolment form (mandatory)": {
    Telugu: "పూర్తి చేసిన PMSBY సమ్మతి మరియు ప్రకటన లేదా నమోదు దరఖాస్తు ఫారం (తప్పనిసరి)",
    Hindi: "भरा हुआ PMSBY सहमति-सह-घोषणा या नामांकन फॉर्म (अनिवार्य)"
  },

  "KYC identity proof (conditional: if valid KYC details are not already available with the bank or post office)": {
    Telugu: "KYC గుర్తింపు రుజువు (బ్యాంకు లేదా పోస్టాఫీస్ వద్ద ఇప్పటికే చెల్లుబాటు అయ్యే KYC వివరాలు అందుబాటులో లేకపోతే మాత్రమే అవసరం)",
    Hindi: "KYC पहचान प्रमाण (केवल तभी आवश्यक जब बैंक या डाकघर के पास पहले से वैध KYC विवरण उपलब्ध न हों)"
  },

  "Nominee name, address and relationship details (for nomination)": {
    Telugu: "నామినీ పేరు, చిరునామా మరియు సంబంధ వివరాలు (నామినేషన్ కోసం)",
    Hindi: "नामांकित व्यक्ति का नाम, पता और संबंध का विवरण (नामांकन के लिए)"
  },

  "Guardian details (conditional: if the nominee is a minor)": {
    Telugu: "సంరక్షకుడి వివరాలు (నామినీ మైనర్ అయినప్పుడు మాత్రమే వర్తిస్తాయి)",
    Hindi: "अभिभावक का विवरण (केवल तब लागू जब नामांकित व्यक्ति नाबालिग हो)"
  },

  "Mobile number and contact details (for communication)": {
    Telugu: "మొబైల్ నంబర్ మరియు సంప్రదింపు వివరాలు (సమాచార మార్పిడి కోసం)",
    Hindi: "मोबाइल नंबर और संपर्क विवरण (संचार के लिए)"
  },

  "Aadhaar number (optional; where available)": {
    Telugu: "ఆధార్ నంబర్ (అందుబాటులో ఉంటే ఐచ్ఛికం)",
    Hindi: "आधार नंबर (उपलब्ध होने पर वैकल्पिक)"
  },
    // Scheme 9: Pradhan Mantri Ujjwala Yojana

  "Completed PMUY Know Your Customer (KYC) application form": {
    Telugu: "పూర్తి చేసిన PMUY కస్టమర్ గుర్తింపు ధృవీకరణ (KYC) దరఖాస్తు ఫారం",
    Hindi: "भरा हुआ PMUY ग्राहक पहचान सत्यापन (KYC) आवेदन फॉर्म"
  },

  "Applicant's Aadhaar card (mandatory)": {
    Telugu: "దరఖాస్తుదారుడి ఆధార్ కార్డు (తప్పనిసరి)",
    Hindi: "आवेदक का आधार कार्ड (अनिवार्य)"
  },

  "Aadhaar cards of all adult family members listed in the family composition document (mandatory)": {
    Telugu: "కుటుంబ సభ్యుల వివరాల పత్రంలో పేర్కొన్న వయోజన కుటుంబ సభ్యులందరి ఆధార్ కార్డులు (తప్పనిసరి)",
    Hindi: "परिवार विवरण दस्तावेज़ में सूचीबद्ध सभी वयस्क परिवार सदस्यों के आधार कार्ड (अनिवार्य)"
  },

  "Latest ration card or other State Government-issued family composition document (mandatory)": {
    Telugu: "తాజా రేషన్ కార్డు లేదా రాష్ట్ర ప్రభుత్వం జారీ చేసిన ఇతర కుటుంబ సభ్యుల వివరాల పత్రం (తప్పనిసరి)",
    Hindi: "नवीनतम राशन कार्ड या राज्य सरकार द्वारा जारी परिवार संरचना का अन्य दस्तावेज़ (अनिवार्य)"
  },

  "Current address proof (conditional: required if the address differs from the applicant's Aadhaar address)": {
    Telugu: "ప్రస్తుత చిరునామా ధృవీకరణ పత్రం (దరఖాస్తుదారుడి ఆధార్ చిరునామాకు భిన్నంగా ఉన్నప్పుడు మాత్రమే అవసరం)",
    Hindi: "वर्तमान पते का प्रमाण (केवल तभी आवश्यक जब पता आवेदक के आधार पते से अलग हो)"
  },

  "Applicant's bank passbook copy or cancelled cheque showing account number and IFSC code": {
    Telugu: "ఖాతా నంబర్ మరియు IFSC కోడ్ చూపించే దరఖాస్తుదారుడి బ్యాంకు పాస్‌బుక్ నకలు లేదా రద్దు చేసిన చెక్కు",
    Hindi: "खाता संख्या और IFSC कोड दर्शाने वाली आवेदक की बैंक पासबुक की प्रति या रद्द किया हुआ चेक"
  },

  "Signed deprivation declaration for poor household eligibility": {
    Telugu: "పేద కుటుంబ అర్హతను నిర్ధారించే సంతకం చేసిన వంచన/లేమి స్వీయ ప్రకటన పత్రం",
    Hindi: "गरीब परिवार की पात्रता की पुष्टि करने वाला हस्ताक्षरित वंचना संबंधी स्व-घोषणा पत्र"
  },

  "Self-declaration in prescribed Annexure I format (conditional: for migrant applicants, covering address and family composition)": {
    Telugu: "నిర్దేశించిన అనుబంధం-I నమూనాలో స్వీయ ప్రకటన పత్రం (వలస దరఖాస్తుదారులకు మాత్రమే; చిరునామా మరియు కుటుంబ సభ్యుల వివరాలతో)",
    Hindi: "निर्धारित अनुलग्नक-I प्रारूप में स्व-घोषणा पत्र (केवल प्रवासी आवेदकों के लिए; पते और परिवार के सदस्यों के विवरण सहित)"
  },
    // Scheme 28: Pradhan Mantri Employment Generation Programme

  "Aadhaar card or Aadhaar enrolment ID (mandatory for identity verification, subject to applicable exceptions)": {
    Telugu: "ఆధార్ కార్డు లేదా ఆధార్ నమోదు ఐడీ (వర్తించే మినహాయింపులకు లోబడి గుర్తింపు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "आधार कार्ड या आधार नामांकन आईडी (लागू छूटों के अधीन पहचान सत्यापन के लिए अनिवार्य)"
  },

  "PAN card (required for application)": {
    Telugu: "PAN కార్డు (దరఖాస్తు కోసం అవసరం)",
    Hindi: "PAN कार्ड (आवेदन के लिए आवश्यक)"
  },

  "Mobile number and contact details": {
    Telugu: "మొబైల్ నంబర్ మరియు సంప్రదింపు వివరాలు",
    Hindi: "मोबाइल नंबर और संपर्क विवरण"
  },

  "Bank account details or passbook": {
    Telugu: "బ్యాంకు ఖాతా వివరాలు లేదా పాస్‌బుక్",
    Hindi: "बैंक खाते का विवरण या पासबुक"
  },

  "Highest educational qualification certificate (conditional: required for projects above the prescribed project-cost limits)": {
    Telugu: "అత్యున్నత విద్యార్హత ధృవీకరణ పత్రం (నిర్దేశించిన ప్రాజెక్టు వ్యయ పరిమితికి మించిన ప్రాజెక్టులకు మాత్రమే అవసరం)",
    Hindi: "उच्चतम शैक्षणिक योग्यता का प्रमाण पत्र (निर्धारित परियोजना लागत सीमा से अधिक लागत वाली परियोजनाओं के लिए ही आवश्यक)"
  },

  "Detailed Project Report (DPR) or project report summary (mandatory)": {
    Telugu: "వివరణాత్మక ప్రాజెక్టు నివేదిక (DPR) లేదా ప్రాజెక్టు నివేదిక సారాంశం (తప్పనిసరి)",
    Hindi: "विस्तृत परियोजना रिपोर्ट (DPR) या परियोजना रिपोर्ट का सारांश (अनिवार्य)"
  },

  "EDP or skill-development training certificate (where completed or required)": {
    Telugu: "EDP లేదా నైపుణ్యాభివృద్ధి శిక్షణ ధృవీకరణ పత్రం (శిక్షణ పూర్తయినప్పుడు లేదా అవసరమైనప్పుడు)",
    Hindi: "EDP या कौशल विकास प्रशिक्षण प्रमाण पत्र (प्रशिक्षण पूरा होने पर या आवश्यक होने पर)"
  },

  "Caste certificate (conditional: for applicants claiming reserved-category benefits)": {
    Telugu: "కుల ధృవీకరణ పత్రం (రిజర్వేషన్ కేటగిరీ ప్రయోజనాలను కోరుకునే దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "जाति प्रमाण पत्र (केवल आरक्षित श्रेणी के लाभ का दावा करने वाले आवेदकों के लिए लागू)"
  },

  "Special Category certificate (conditional: where applicable)": {
    Telugu: "ప్రత్యేక కేటగిరీ ధృవీకరణ పత్రం (వర్తించే సందర్భాల్లో మాత్రమే)",
    Hindi: "विशेष श्रेणी प्रमाण पत्र (जहाँ लागू हो, वहीं आवश्यक)"
  },

  "Rural Area certificate (conditional: for applicants claiming rural-area benefits)": {
    Telugu: "గ్రామీణ ప్రాంత ధృవీకరణ పత్రం (గ్రామీణ ప్రాంత ప్రయోజనాలను కోరుకునే దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "ग्रामीण क्षेत्र प्रमाण पत्र (केवल ग्रामीण क्षेत्र के लाभ का दावा करने वाले आवेदकों के लिए लागू)"
  },

  "Registration certificate and authorised signatory documents (conditional: for institutional applicants)": {
    Telugu: "నమోదు ధృవీకరణ పత్రం మరియు అధీకృత సంతకదారుడి పత్రాలు (సంస్థాగత దరఖాస్తుదారులకు మాత్రమే వర్తిస్తాయి)",
    Hindi: "पंजीकरण प्रमाण पत्र और अधिकृत हस्ताक्षरकर्ता के दस्तावेज़ (केवल संस्थागत आवेदकों के लिए लागू)"
  },

  "Any additional documents requested by the implementing agency or financing bank": {
    Telugu: "అమలు సంస్థ లేదా రుణం అందించే బ్యాంకు కోరే ఏవైనా అదనపు పత్రాలు",
    Hindi: "कार्यान्वयन एजेंसी या वित्तपोषण करने वाले बैंक द्वारा माँगे गए कोई भी अतिरिक्त दस्तावेज़"
  },
    // Scheme 40: Rajiv Yuva Vikasam

  "Applicant's Aadhaar card (mandatory for identity verification)": {
    Telugu: "దరఖాస్తుదారుడి ఆధార్ కార్డు (గుర్తింపు ధృవీకరణ కోసం తప్పనిసరి)",
    Hindi: "आवेदक का आधार कार्ड (पहचान सत्यापन के लिए अनिवार्य)"
  },

  "Caste certificate issued by MeeSeva or the competent authority (mandatory for eligible SC, ST, BC and other notified categories)": {
    Telugu: "మీసేవ లేదా సంబంధిత అధికార సంస్థ జారీ చేసిన కుల ధృవీకరణ పత్రం (అర్హులైన SC, ST, BC మరియు ఇతర నోటిఫై చేసిన కేటగిరీలకు తప్పనిసరి)",
    Hindi: "मीसेवा या सक्षम प्राधिकारी द्वारा जारी जाति प्रमाण पत्र (पात्र SC, ST, BC और अन्य अधिसूचित श्रेणियों के लिए अनिवार्य)"
  },

  "Ration Card or Food Security Card (for family and income eligibility verification)": {
    Telugu: "రేషన్ కార్డు లేదా ఆహార భద్రత కార్డు (కుటుంబ మరియు ఆదాయ అర్హతను ధృవీకరించడానికి)",
    Hindi: "राशन कार्ड या खाद्य सुरक्षा कार्ड (परिवार और आय संबंधी पात्रता सत्यापन के लिए)"
  },

  "Income certificate issued through MeeSeva (conditional: required if the applicant does not have a ration or Food Security Card)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (దరఖాస్తుదారుడి వద్ద రేషన్ లేదా ఆహార భద్రత కార్డు లేనప్పుడు మాత్రమే అవసరం)",
    Hindi: "मीसेवा द्वारा जारी आय प्रमाण पत्र (केवल तभी आवश्यक जब आवेदक के पास राशन या खाद्य सुरक्षा कार्ड न हो)"
  },

  "Recent passport-size photograph (required for the application)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (దరఖాస్తు కోసం అవసరం)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (आवेदन के लिए आवश्यक)"
  },

  "Completed Rajiv Yuva Vikasam application form and application number (mandatory for application processing)": {
    Telugu: "పూర్తి చేసిన రాజీవ్ యువ వికాసం దరఖాస్తు ఫారం మరియు దరఖాస్తు నంబర్ (దరఖాస్తు ప్రక్రియ కోసం తప్పనిసరి)",
    Hindi: "भरा हुआ राजीव युवा विकासम आवेदन फॉर्म और आवेदन संख्या (आवेदन प्रक्रिया के लिए अनिवार्य)"
  },

  "Applicant's mobile number and residential address (required application details)": {
    Telugu: "దరఖాస్తుదారుడి మొబైల్ నంబర్ మరియు నివాస చిరునామా (దరఖాస్తుకు అవసరమైన వివరాలు)",
    Hindi: "आवेदक का मोबाइल नंबर और आवासीय पता (आवेदन के लिए आवश्यक विवरण)"
  },

  "Educational qualification certificates (where applicable to the proposed activity or eligibility)": {
    Telugu: "విద్యార్హత ధృవీకరణ పత్రాలు (ప్రతిపాదిత కార్యకలాపం లేదా అర్హతకు వర్తించే సందర్భాల్లో)",
    Hindi: "शैक्षणिक योग्यता प्रमाण पत्र (प्रस्तावित गतिविधि या पात्रता के लिए जहाँ लागू हो)"
  },

  "Permanent driving licence (conditional: for applicants seeking assistance for transport-sector activities)": {
    Telugu: "శాశ్వత డ్రైవింగ్ లైసెన్స్ (రవాణా రంగ కార్యకలాపాల కోసం సహాయం కోరే దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "स्थायी ड्राइविंग लाइसेंस (केवल परिवहन क्षेत्र की गतिविधियों के लिए सहायता माँगने वाले आवेदकों पर लागू)"
  },

  "Pattadar Passbook or accepted land records (conditional: for agriculture and land-related activities)": {
    Telugu: "పట్టాదార్ పాస్‌బుక్ లేదా ఆమోదించిన భూమి రికార్డులు (వ్యవసాయం మరియు భూమికి సంబంధించిన కార్యకలాపాలకు మాత్రమే వర్తిస్తాయి)",
    Hindi: "पट्टादार पासबुक या स्वीकृत भूमि रिकॉर्ड (केवल कृषि और भूमि संबंधी गतिविधियों के लिए लागू)"
  },

  "SADAREM disability certificate (conditional: for applicants claiming disability-related priority or eligibility)": {
    Telugu: "సదరెం వైకల్య ధృవీకరణ పత్రం (వైకల్యానికి సంబంధించిన ప్రాధాన్యత లేదా అర్హత కోరే దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "सदारेम दिव्यांगता प्रमाण पत्र (केवल दिव्यांगता संबंधी प्राथमिकता या पात्रता का दावा करने वाले आवेदकों के लिए लागू)"
  },

  "Vulnerable Group certificate issued by the Mandal Level Committee (conditional: for applicants claiming vulnerable-group priority)": {
    Telugu: "మండల స్థాయి కమిటీ జారీ చేసిన బలహీన వర్గ ధృవీకరణ పత్రం (బలహీన వర్గ ప్రాధాన్యత కోరే దరఖాస్తుదారులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "मंडल स्तरीय समिति द्वारा जारी कमजोर वर्ग प्रमाण पत्र (केवल कमजोर वर्ग की प्राथमिकता का दावा करने वाले आवेदकों के लिए लागू)"
  },

  "Skill-training or technical qualification certificate (conditional: where relevant to the proposed self-employment activity)": {
    Telugu: "నైపుణ్య శిక్షణ లేదా సాంకేతిక అర్హత ధృవీకరణ పత్రం (ప్రతిపాదిత స్వయం ఉపాధి కార్యకలాపానికి సంబంధించినప్పుడు మాత్రమే అవసరం)",
    Hindi: "कौशल प्रशिक्षण या तकनीकी योग्यता प्रमाण पत्र (प्रस्तावित स्वरोजगार गतिविधि से संबंधित होने पर ही आवश्यक)"
  },

  "Bank account details, bank name, branch and IFSC code (required for financial assistance processing)": {
    Telugu: "బ్యాంకు ఖాతా వివరాలు, బ్యాంకు పేరు, శాఖ మరియు IFSC కోడ్ (ఆర్థిక సహాయం ప్రక్రియ కోసం అవసరం)",
    Hindi: "बैंक खाते का विवरण, बैंक का नाम, शाखा और IFSC कोड (वित्तीय सहायता प्रक्रिया के लिए आवश्यक)"
  },

  "PAN details (where applicable or requested during financial assistance processing)": {
    Telugu: "PAN వివరాలు (వర్తించే సందర్భాల్లో లేదా ఆర్థిక సహాయం ప్రక్రియ సమయంలో కోరినప్పుడు)",
    Hindi: "PAN विवरण (जहाँ लागू हो या वित्तीय सहायता प्रक्रिया के दौरान माँगे जाने पर)"
  },

  "Any additional documents requested by the concerned Welfare Corporation or Mandal/Municipal verification authority": {
    Telugu: "సంబంధిత సంక్షేమ కార్పొరేషన్ లేదా మండల/మున్సిపల్ ధృవీకరణ అధికారి కోరే ఏవైనా అదనపు పత్రాలు",
    Hindi: "संबंधित कल्याण निगम या मंडल/नगरपालिका सत्यापन प्राधिकारी द्वारा माँगे गए कोई भी अतिरिक्त दस्तावेज़"
  },
    // Scheme 14: Rythu Bharosa

  "Aadhaar card or Aadhaar number (for identity verification; consent as applicable)": {
    Telugu: "ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (గుర్తింపు ధృవీకరణ కోసం; వర్తించే సందర్భాల్లో సమ్మతితో)",
    Hindi: "आधार कार्ड या आधार नंबर (पहचान सत्यापन के लिए; जहाँ लागू हो, सहमति के साथ)"
  },

  "Pattadar Passbook (PPB) or land ownership records (for landholding verification)": {
    Telugu: "పట్టాదార్ పాస్‌బుక్ (PPB) లేదా భూమి యాజమాన్య రికార్డులు (భూమి యాజమాన్యాన్ని ధృవీకరించడానికి)",
    Hindi: "पट्टादार पासबुक (PPB) या भूमि स्वामित्व रिकॉर्ड (भूमि स्वामित्व के सत्यापन के लिए)"
  },

  "Bank passbook copy or bank account proof (for DBT payment details)": {
    Telugu: "DBT చెల్లింపుల వివరాల కోసం బ్యాంకు పాస్‌బుక్ నకలు లేదా బ్యాంకు ఖాతా రుజువు",
    Hindi: "DBT भुगतान विवरण के लिए बैंक पासबुक की प्रति या बैंक खाते का प्रमाण"
  },

  "Bank account details (account number and IFSC code)": {
    Telugu: "బ్యాంకు ఖాతా వివరాలు (ఖాతా నంబర్ మరియు IFSC కోడ్)",
    Hindi: "बैंक खाते का विवरण (खाता संख्या और IFSC कोड)"
  },

  "Land survey number and extent of agricultural land (for land verification)": {
    Telugu: "భూమి సర్వే నంబర్ మరియు వ్యవసాయ భూమి విస్తీర్ణం (భూమి ధృవీకరణ కోసం)",
    Hindi: "भूमि सर्वेक्षण संख्या और कृषि भूमि का क्षेत्रफल (भूमि सत्यापन के लिए)"
  },

  "Tenant-farming or cultivation records (conditional: where tenant farmers are covered under applicable government instructions)": {
    Telugu: "కౌలు వ్యవసాయం లేదా సాగుకు సంబంధించిన రికార్డులు (వర్తించే ప్రభుత్వ సూచనల పరిధిలో కౌలు రైతులు ఉన్నప్పుడు మాత్రమే వర్తిస్తాయి)",
    Hindi: "किरायेदारी खेती या कृषि संबंधी रिकॉर्ड (लागू सरकारी निर्देशों के तहत किरायेदार किसानों को शामिल किए जाने पर ही लागू)"
  },

  "Aadhaar consent form (where required by the department)": {
    Telugu: "ఆధార్ సమ్మతి పత్రం (శాఖ కోరినప్పుడు)",
    Hindi: "आधार सहमति पत्र (विभाग द्वारा माँगे जाने पर)"
  },

  "Completed Bank Details Collection Form (where required by the Agriculture Department)": {
    Telugu: "పూర్తి చేసిన బ్యాంకు వివరాల సేకరణ ఫారం (వ్యవసాయ శాఖ కోరినప్పుడు)",
    Hindi: "भरा हुआ बैंक विवरण संग्रह फॉर्म (कृषि विभाग द्वारा माँगे जाने पर)"
  },
    // Scheme 35: Rythu Bima

  "ENROLMENT: Farmer's Aadhaar card or Aadhaar number (required for identity and age verification)": {
    Telugu: "నమోదు: రైతు ఆధార్ కార్డు లేదా ఆధార్ నంబర్ (గుర్తింపు మరియు వయస్సు ధృవీకరణ కోసం అవసరం)",
    Hindi: "नामांकन: किसान का आधार कार्ड या आधार नंबर (पहचान और आयु सत्यापन के लिए आवश्यक)"
  },

  "ENROLMENT: Pattadar Passbook (PPB) copy or accepted Record of Forest Rights (RoFR) Patta (required to establish eligible landholder status)": {
    Telugu: "నమోదు: పట్టాదార్ పాస్‌బుక్ (PPB) నకలు లేదా ఆమోదించిన అటవీ హక్కుల రికార్డు (RoFR) పట్టా (అర్హత కలిగిన భూమి యజమాని హోదాను నిర్ధారించడానికి అవసరం)",
    Hindi: "नामांकन: पट्टादार पासबुक (PPB) की प्रति या स्वीकृत वन अधिकार रिकॉर्ड (RoFR) पट्टा (पात्र भूमिधारक की स्थिति स्थापित करने के लिए आवश्यक)"
  },

  "ENROLMENT: Completed Rythu Bima enrolment-cum-nomination form (mandatory for recording farmer and nominee details)": {
    Telugu: "నమోదు: పూర్తి చేసిన రైతు బీమా నమోదు మరియు నామినేషన్ ఫారం (రైతు మరియు నామినీ వివరాలను నమోదు చేయడానికి తప్పనిసరి)",
    Hindi: "नामांकन: भरा हुआ रैतु बीमा नामांकन-सह-नामांकन फॉर्म (किसान और नामांकित व्यक्ति का विवरण दर्ज करने के लिए अनिवार्य)"
  },

  "ENROLMENT: Nominee's Aadhaar card or accepted identity details (required for nominee identification)": {
    Telugu: "నమోదు: నామినీ ఆధార్ కార్డు లేదా ఆమోదించిన గుర్తింపు వివరాలు (నామినీ గుర్తింపు కోసం అవసరం)",
    Hindi: "नामांकन: नामांकित व्यक्ति का आधार कार्ड या स्वीकृत पहचान विवरण (नामांकित व्यक्ति की पहचान के लिए आवश्यक)"
  },

  "ENROLMENT: Farmer's date of birth and mobile number (required for eligibility and enrolment records)": {
    Telugu: "నమోదు: రైతు పుట్టిన తేదీ మరియు మొబైల్ నంబర్ (అర్హత మరియు నమోదు రికార్డుల కోసం అవసరం)",
    Hindi: "नामांकन: किसान की जन्म तिथि और मोबाइल नंबर (पात्रता और नामांकन रिकॉर्ड के लिए आवश्यक)"
  },

  "ENROLMENT: Nominee's name, age, relationship, address and contact details (required for nomination)": {
    Telugu: "నమోదు: నామినీ పేరు, వయస్సు, సంబంధం, చిరునామా మరియు సంప్రదింపు వివరాలు (నామినేషన్ కోసం అవసరం)",
    Hindi: "नामांकन: नामांकित व्यक्ति का नाम, आयु, संबंध, पता और संपर्क विवरण (नामांकन के लिए आवश्यक)"
  },

  "CLAIM: Official death certificate of the enrolled farmer (mandatory for an insurance claim)": {
    Telugu: "క్లెయిమ్: నమోదు చేసుకున్న రైతు అధికారిక మరణ ధృవీకరణ పత్రం (బీమా క్లెయిమ్ కోసం తప్పనిసరి)",
    Hindi: "दावा: पंजीकृत किसान का आधिकारिक मृत्यु प्रमाण पत्र (बीमा दावा करने के लिए अनिवार्य)"
  },

  "CLAIM: Identity proof or Aadhaar details of the deceased insured farmer (for matching the enrolment record)": {
    Telugu: "క్లెయిమ్: మరణించిన బీమా పొందిన రైతు గుర్తింపు రుజువు లేదా ఆధార్ వివరాలు (నమోదు రికార్డుతో సరిపోల్చడానికి)",
    Hindi: "दावा: मृत बीमित किसान का पहचान प्रमाण या आधार विवरण (नामांकन रिकॉर्ड से मिलान करने के लिए)"
  },

  "CLAIM: Nominee's Aadhaar card or accepted identity proof (for claimant verification)": {
    Telugu: "క్లెయిమ్: నామినీ ఆధార్ కార్డు లేదా ఆమోదించిన గుర్తింపు రుజువు (క్లెయిమ్‌దారుడి ధృవీకరణ కోసం)",
    Hindi: "दावा: नामांकित व्यक्ति का आधार कार्ड या स्वीकृत पहचान प्रमाण (दावेदार के सत्यापन के लिए)"
  },

  "CLAIM: Pattadar Passbook details or copy of the deceased farmer (for verification of the insured farmer's record)": {
    Telugu: "క్లెయిమ్: మరణించిన రైతు పట్టాదార్ పాస్‌బుక్ వివరాలు లేదా నకలు (బీమా పొందిన రైతు రికార్డును ధృవీకరించడానికి)",
    Hindi: "दावा: मृत किसान की पट्टादार पासबुक का विवरण या प्रति (बीमित किसान के रिकॉर्ड के सत्यापन के लिए)"
  },

  "CLAIM: Nominee's or minor nominee's appointee/guardian bank account details, including account number and IFSC (for insurance benefit transfer)": {
    Telugu: "క్లెయిమ్: నామినీ లేదా మైనర్ నామినీ నియమిత వ్యక్తి/సంరక్షకుడి బ్యాంకు ఖాతా వివరాలు, ఖాతా నంబర్ మరియు IFSC సహా (బీమా ప్రయోజనాన్ని బదిలీ చేయడానికి)",
    Hindi: "दावा: नामांकित व्यक्ति या नाबालिग नामांकित व्यक्ति के नियुक्त प्रतिनिधि/अभिभावक के बैंक खाते का विवरण, खाता संख्या और IFSC सहित (बीमा लाभ हस्तांतरित करने के लिए)"
  },

  "CLAIM: Nominee's or appointee's address and relationship details (for claim verification)": {
    Telugu: "క్లెయిమ్: నామినీ లేదా నియమిత వ్యక్తి చిరునామా మరియు సంబంధ వివరాలు (క్లెయిమ్ ధృవీకరణ కోసం)",
    Hindi: "दावा: नामांकित व्यक्ति या नियुक्त प्रतिनिधि का पता और संबंध का विवरण (दावा सत्यापन के लिए)"
  },

  "CLAIM: Official Rythu Bima claim form completed and signed by the nominee or appointee": {
    Telugu: "క్లెయిమ్: నామినీ లేదా నియమిత వ్యక్తి పూర్తి చేసి సంతకం చేసిన అధికారిక రైతు బీమా క్లెయిమ్ ఫారం",
    Hindi: "दावा: नामांकित व्यक्ति या नियुक्त प्रतिनिधि द्वारा भरा और हस्ताक्षरित आधिकारिक रैतु बीमा दावा फॉर्म"
  },

  "CLAIM: Any additional documents requested by the Agriculture Department or Life Insurance Corporation during claim verification": {
    Telugu: "క్లెయిమ్: క్లెయిమ్ ధృవీకరణ సమయంలో వ్యవసాయ శాఖ లేదా జీవిత బీమా సంస్థ కోరే ఏవైనా అదనపు పత్రాలు",
    Hindi: "दावा: दावा सत्यापन के दौरान कृषि विभाग या जीवन बीमा निगम द्वारा माँगे गए कोई भी अतिरिक्त दस्तावेज़"
  },
    // Scheme 34: SC Land Purchase Scheme

  "Applicant's Aadhaar card or other accepted government identity proof (for identity verification)": {
    Telugu: "దరఖాస్తుదారుడి ఆధార్ కార్డు లేదా ఆమోదించిన ఇతర ప్రభుత్వ గుర్తింపు పత్రం (గుర్తింపు ధృవీకరణ కోసం)",
    Hindi: "आवेदक का आधार कार्ड या अन्य स्वीकृत सरकारी पहचान प्रमाण (पहचान सत्यापन के लिए)"
  },

  "Scheduled Caste (SC) caste certificate issued by the competent authority (for category verification)": {
    Telugu: "సంబంధిత అధికార సంస్థ జారీ చేసిన షెడ్యూల్డ్ కులం (SC) కుల ధృవీకరణ పత్రం (కేటగిరీ ధృవీకరణ కోసం)",
    Hindi: "सक्षम प्राधिकारी द्वारा जारी अनुसूचित जाति (SC) जाति प्रमाण पत्र (श्रेणी सत्यापन के लिए)"
  },

  "Telangana residence or nativity proof (for State residency verification)": {
    Telugu: "తెలంగాణ నివాస లేదా స్థానికత ధృవీకరణ పత్రం (రాష్ట్ర నివాసాన్ని నిర్ధారించడానికి)",
    Hindi: "तेलंगाना निवास या मूल-निवास प्रमाण (राज्य में निवास सत्यापन के लिए)"
  },

  "Ration card or other family identification document (for household and family details, where required)": {
    Telugu: "రేషన్ కార్డు లేదా ఇతర కుటుంబ గుర్తింపు పత్రం (అవసరమైనప్పుడు కుటుంబ మరియు ఇంటి వివరాల కోసం)",
    Hindi: "राशन कार्ड या अन्य पारिवारिक पहचान दस्तावेज़ (जहाँ आवश्यक हो, परिवार और घरेलू विवरण के लिए)"
  },

  "Income certificate issued by the competent authority (for verification of poor-household eligibility, where required)": {
    Telugu: "సంబంధిత అధికార సంస్థ జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (అవసరమైనప్పుడు పేద కుటుంబ అర్హతను నిర్ధారించడానికి)",
    Hindi: "सक्षम प्राधिकारी द्वारा जारी आय प्रमाण पत्र (जहाँ आवश्यक हो, गरीब परिवार की पात्रता सत्यापित करने के लिए)"
  },

  "Landholding and revenue records of the applicant and family (for verification of landless or agricultural-family eligibility)": {
    Telugu: "దరఖాస్తుదారుడు మరియు కుటుంబానికి సంబంధించిన భూమి యాజమాన్య మరియు రెవెన్యూ రికార్డులు (భూమిలేని లేదా వ్యవసాయ కుటుంబ అర్హతను నిర్ధారించడానికి)",
    Hindi: "आवेदक और परिवार के भूमि स्वामित्व तथा राजस्व रिकॉर्ड (भूमिहीन या कृषि परिवार की पात्रता सत्यापित करने के लिए)"
  },

  "Agricultural labour or occupation details (for verification of dependence on agriculture)": {
    Telugu: "వ్యవసాయ కూలీ పని లేదా వృత్తి వివరాలు (వ్యవసాయంపై ఆధారపడటాన్ని నిర్ధారించడానికి)",
    Hindi: "कृषि मजदूरी या व्यवसाय का विवरण (कृषि पर निर्भरता सत्यापित करने के लिए)"
  },

  "Bank passbook first page or bank account details (for eligible financial assistance and benefit transfers)": {
    Telugu: "అర్హమైన ఆర్థిక సహాయం మరియు ప్రయోజనాల బదిలీ కోసం బ్యాంకు పాస్‌బుక్ మొదటి పేజీ లేదా బ్యాంకు ఖాతా వివరాలు",
    Hindi: "पात्र वित्तीय सहायता और लाभ हस्तांतरण के लिए बैंक पासबुक का पहला पृष्ठ या बैंक खाते का विवरण"
  },

  "Recent passport-size photograph (for beneficiary identification and records)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (లబ్ధిదారుడి గుర్తింపు మరియు రికార్డుల కోసం)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (लाभार्थी की पहचान और रिकॉर्ड के लिए)"
  },

  "Completed application or beneficiary identification form (as prescribed by the district SC Development Corporation)": {
    Telugu: "జిల్లా SC అభివృద్ధి కార్పొరేషన్ నిర్దేశించిన పూర్తి చేసిన దరఖాస్తు లేదా లబ్ధిదారుల గుర్తింపు ఫారం",
    Hindi: "जिला SC विकास निगम द्वारा निर्धारित भरा हुआ आवेदन या लाभार्थी पहचान फॉर्म"
  },

  "Field enquiry, landlessness verification and beneficiary selection records (prepared or verified by the concerned government officials)": {
    Telugu: "క్షేత్రస్థాయి విచారణ, భూమిలేనితనం ధృవీకరణ మరియు లబ్ధిదారుల ఎంపిక రికార్డులు (సంబంధిత ప్రభుత్వ అధికారులు తయారు చేసినవి లేదా ధృవీకరించినవి)",
    Hindi: "क्षेत्रीय जाँच, भूमिहीनता सत्यापन और लाभार्थी चयन रिकॉर्ड (संबंधित सरकारी अधिकारियों द्वारा तैयार या सत्यापित)"
  },

  "Any additional documents requested by the District Collector, SC Development Corporation or concerned MRO office": {
    Telugu: "జిల్లా కలెక్టర్, SC అభివృద్ధి కార్పొరేషన్ లేదా సంబంధిత MRO కార్యాలయం కోరే ఏవైనా అదనపు పత్రాలు",
    Hindi: "जिला कलेक्टर, SC विकास निगम या संबंधित MRO कार्यालय द्वारा माँगे गए कोई भी अतिरिक्त दस्तावेज़"
  },
    // Scheme 13: Shaadi Mubarak

  "Bride's scanned Aadhaar card (mandatory)": {
    Telugu: "వధువు ఆధార్ కార్డు స్కాన్ చేసిన ప్రతిని (తప్పనిసరి)",
    Hindi: "दुल्हन के आधार कार्ड की स्कैन की हुई प्रति (अनिवार्य)"
  },

  "Bride's mother's scanned Aadhaar card (mandatory)": {
    Telugu: "వధువు తల్లి ఆధార్ కార్డు స్కాన్ చేసిన ప్రతిని (తప్పనిసరి)",
    Hindi: "दुल्हन की माँ के आधार कार्ड की स्कैन की हुई प्रति (अनिवार्य)"
  },

  "Bridegroom's scanned Aadhaar card or other accepted identity proof": {
    Telugu: "వరుడి ఆధార్ కార్డు స్కాన్ చేసిన ప్రతి లేదా ఆమోదించిన ఇతర గుర్తింపు రుజువు",
    Hindi: "दूल्हे के आधार कार्ड की स्कैन की हुई प्रति या अन्य स्वीकृत पहचान प्रमाण"
  },

  "Bride's mother's bank passbook copy (mandatory)": {
    Telugu: "వధువు తల్లి బ్యాంకు పాస్‌బుక్ నకలు (తప్పనిసరి)",
    Hindi: "दुल्हन की माँ की बैंक पासबुक की प्रति (अनिवार्य)"
  },

  "Bride's bank passbook copy (conditional: for orphan applicants, as applicable)": {
    Telugu: "వధువు బ్యాంకు పాస్‌బుక్ నకలు (అనాథ దరఖాస్తుదారులకు వర్తించే సందర్భాల్లో మాత్రమే)",
    Hindi: "दुल्हन की बैंक पासबुक की प्रति (जहाँ लागू हो, केवल अनाथ आवेदकों के लिए)"
  },

  "Bride's photograph (mandatory)": {
    Telugu: "వధువు ఫోటో (తప్పనిసరి)",
    Hindi: "दुल्हन की फोटो (अनिवार्य)"
  },

  "Wedding photograph (mandatory)": {
    Telugu: "వివాహ ఫోటో (తప్పనిసరి)",
    Hindi: "शादी की फोटो (अनिवार्य)"
  },

  "Marriage certificate (as required by the application)": {
    Telugu: "వివాహ ధృవీకరణ పత్రం (దరఖాస్తు ప్రకారం అవసరమైనప్పుడు)",
    Hindi: "विवाह प्रमाण पत्र (आवेदन के अनुसार आवश्यक होने पर)"
  },

  "Confirmation letter from the concerned religious head": {
    Telugu: "సంబంధిత మత పెద్ద జారీ చేసిన నిర్ధారణ లేఖ",
    Hindi: "संबंधित धार्मिक प्रमुख द्वारा जारी पुष्टि पत्र"
  },

  "Income certificate (mandatory)": {
    Telugu: "ఆదాయ ధృవీకరణ పత్రం (తప్పనిసరి)",
    Hindi: "आय प्रमाण पत्र (अनिवार्य)"
  },

  "Caste-cum-nativity certificate (mandatory)": {
    Telugu: "కులం మరియు స్థానికత ధృవీకరణ పత్రం (తప్పనిసరి)",
    Hindi: "जाति-सह-मूल निवास प्रमाण पत्र (अनिवार्य)"
  },

  "Bride's age proof certificate": {
    Telugu: "వధువు వయస్సు ధృవీకరణ పత్రం",
    Hindi: "दुल्हन का आयु प्रमाण पत्र"
  },

  "Wedding card (optional, if available)": {
    Telugu: "వివాహ ఆహ్వాన పత్రిక (అందుబాటులో ఉంటే ఐచ్ఛికం)",
    Hindi: "शादी का निमंत्रण पत्र (उपलब्ध होने पर वैकल्पिक)"
  },

  "Disability certificate (conditional: if claiming disability-related assistance)": {
    Telugu: "వైకల్య ధృవీకరణ పత్రం (వైకల్యానికి సంబంధించిన సహాయం కోరినప్పుడు మాత్రమే వర్తిస్తుంది)",
    Hindi: "दिव्यांगता प्रमाण पत्र (केवल दिव्यांगता संबंधी सहायता का दावा करने पर लागू)"
  },
    // Scheme 17: Telangana Pre-Matric Scholarships

  "Student's Aadhaar card or Aadhaar enrolment details (mandatory)": {
    Telugu: "విద్యార్థి ఆధార్ కార్డు లేదా ఆధార్ నమోదు వివరాలు (తప్పనిసరి)",
    Hindi: "विद्यार्थी का आधार कार्ड या आधार नामांकन विवरण (अनिवार्य)"
  },

  "Caste certificate issued through MeeSeva (where applicable to the scholarship category)": {
    Telugu: "మీసేవ ద్వారా జారీ చేసిన కుల ధృవీకరణ పత్రం (స్కాలర్‌షిప్ కేటగిరీకి వర్తించే సందర్భాల్లో)",
    Hindi: "मीसेवा द्वारा जारी जाति प्रमाण पत्र (छात्रवृत्ति श्रेणी पर लागू होने की स्थिति में)"
  },

  "Income certificate issued through MeeSeva after 01-04-2025 (where applicable)": {
    Telugu: "01-04-2025 తర్వాత మీసేవ ద్వారా జారీ చేసిన ఆదాయ ధృవీకరణ పత్రం (వర్తించే సందర్భాల్లో)",
    Hindi: "01-04-2025 के बाद मीसेवा द्वारा जारी आय प्रमाण पत्र (जहाँ लागू हो)"
  },

  "Student's bank passbook first page showing name, account number and IFSC (not required for EBC students under current instructions)": {
    Telugu: "విద్యార్థి పేరు, ఖాతా నంబర్ మరియు IFSC చూపించే బ్యాంకు పాస్‌బుక్ మొదటి పేజీ (ప్రస్తుత సూచనల ప్రకారం EBC విద్యార్థులకు అవసరం లేదు)",
    Hindi: "विद्यार्थी का नाम, खाता संख्या और IFSC दर्शाने वाली बैंक पासबुक का पहला पृष्ठ (वर्तमान निर्देशों के अनुसार EBC विद्यार्थियों के लिए आवश्यक नहीं)"
  },

  "Study/Bonafide certificates covering the last seven consecutive years of study (where required)": {
    Telugu: "గత వరుసగా ఏడు సంవత్సరాల విద్యాభ్యాసాన్ని తెలిపే స్టడీ/బోనఫైడ్ ధృవీకరణ పత్రాలు (అవసరమైనప్పుడు)",
    Hindi: "पिछले लगातार सात वर्षों की पढ़ाई को दर्शाने वाले अध्ययन/बोनाफाइड प्रमाण पत्र (जहाँ आवश्यक हो)"
  },

  "Latest passport-size photograph (mandatory)": {
    Telugu: "ఇటీవల తీసిన పాస్‌పోర్ట్ సైజు ఫోటో (తప్పనిసరి)",
    Hindi: "हाल ही में खींची गई पासपोर्ट आकार की फोटो (अनिवार्य)"
  },

  "SSC hall-ticket number, year of passing and type of pass (required for fresh registration)": {
    Telugu: "SSC హాల్‌టికెట్ నంబర్, ఉత్తీర్ణత సాధించిన సంవత్సరం మరియు ఉత్తీర్ణత రకం (కొత్త నమోదు కోసం అవసరం)",
    Hindi: "SSC हॉल टिकट नंबर, उत्तीर्ण होने का वर्ष और उत्तीर्णता का प्रकार (नए पंजीकरण के लिए आवश्यक)"
  },

  "Student's mobile number (for OTP; a family member's number may also be used)": {
    Telugu: "విద్యార్థి మొబైల్ నంబర్ (OTP కోసం; కుటుంబ సభ్యుడి మొబైల్ నంబర్‌ను కూడా ఉపయోగించవచ్చు)",
    Hindi: "विद्यार्थी का मोबाइल नंबर (OTP के लिए; परिवार के किसी सदस्य का नंबर भी उपयोग किया जा सकता है)"
  },

  "CET allotment order (conditional: for students admitted through a Common Entrance Test)": {
    Telugu: "CET కేటాయింపు ఉత్తర్వు (కామన్ ఎంట్రన్స్ టెస్ట్ ద్వారా ప్రవేశం పొందిన విద్యార్థులకు మాత్రమే వర్తిస్తుంది)",
    Hindi: "CET आवंटन आदेश (केवल कॉमन एंट्रेंस टेस्ट के माध्यम से प्रवेश पाने वाले विद्यार्थियों के लिए लागू)"
  },

  "SADAREM/disability certificate (conditional: where disability-related eligibility is claimed)": {
    Telugu: "సదరెం/వైకల్య ధృవీకరణ పత్రం (వైకల్యానికి సంబంధించిన అర్హతను కోరినప్పుడు మాత్రమే వర్తిస్తుంది)",
    Hindi: "सदारेम/दिव्यांगता प्रमाण पत्र (केवल दिव्यांगता संबंधी पात्रता का दावा करने पर लागू)"
  },

  "Occupation certificate (conditional: for applicants under the unclean and hazardous occupation component, issued by the competent authority)": {
    Telugu: "వృత్తి ధృవీకరణ పత్రం (అపరిశుభ్రమైన మరియు ప్రమాదకర వృత్తుల విభాగం కింద దరఖాస్తు చేసుకునేవారికి మాత్రమే; సంబంధిత అధికార సంస్థ జారీ చేయాలి)",
    Hindi: "व्यवसाय प्रमाण पत्र (अस्वच्छ और जोखिमपूर्ण व्यवसाय घटक के तहत आवेदन करने वालों के लिए; सक्षम प्राधिकारी द्वारा जारी किया जाना चाहिए)"
  }
};

function DocumentChecklist({ onBackHome }) {
  const [schemes, setSchemes] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState("");
  const [documents, setDocuments] = useState([]);
  const [checkedDocuments, setCheckedDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("English");

  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoError, setPhotoError] = useState("");
  const photoInputRef = useRef(null);

  const [uploadedDocuments, setUploadedDocuments] = useState({});
  const [uploadErrors, setUploadErrors] = useState({});
  const documentInputRefs = useRef({});
  const previewUrlsRef = useRef({});
  const checklistRef = useRef(null);

  const API_URL = "http://localhost:5000/api";
  const MAX_DOCUMENT_SIZE = 5 * 1024 * 1024;

  const translations = {
    English: {
      title: "Document Checklist Assistant",
      subtitle: "Prepare your documents before applying for a government scheme.",
      select: "Select a Government Scheme",
      choose: "-- Choose a scheme --",
      required: "Required Documents",
      available: "Documents You Have",
      missing: "Documents Remaining",
      progress: "Preparation Progress",
      download: "Download Checklist",
print: "Print Checklist",
      back: "Back Home",
      loading: "Loading schemes...",
      noDocuments: "Specific document requirements are not currently available for this scheme.",
      officialNote: "Please check the official government website or department for the latest document requirements.",
      complete: "Congratulations! You have checked all listed documents.",
      note: "Document requirements may change. Always confirm the latest requirements with the official department.",
      completed: "Completed",
      remaining: "Remaining",
      documents: "Documents",
      loadError: "Unable to load schemes. Please check your backend.",
      detailsError: "Unable to load document requirements.",
      printError: "Please select a scheme with available document information.",
      uploadPhoto: "Upload Passport-size Photo",
      replacePhoto: "Replace Photo",
      removePhoto: "Remove Photo",
      photoUploaded: "Photo uploaded successfully",
      photoHint: "JPG, JPEG or PNG | Maximum size: 2 MB",
      invalidPhoto: "Please select a JPG, JPEG or PNG image.",
      largePhoto: "Photo size must not exceed 2 MB.",
      photoPrivacy: "Your photo is previewed locally and is not sent to any server.",
      uploadDocument: "Upload Document",
      replaceDocument: "Replace Document",
      removeDocument: "Remove Document",
      documentUploaded: "Document uploaded successfully",
      documentHint: "PDF, JPG, JPEG or PNG | Maximum size: 5 MB",
      invalidDocument: "Please select a PDF, JPG, JPEG or PNG file.",
      largeDocument: "File size must not exceed 5 MB.",
      documentPrivacy: "Your document stays in this browser and is not sent to any server.",
      viewFile: "View uploaded file",
      infoOnly: "Enter this information in the application form. No separate file upload is needed.",
      noticeOnly: "The programme guidelines do not prescribe a universal document-upload checklist. Confirm any specific requirements with your Anganwadi Worker or the concerned department."
    },

    Telugu: {
      title: "పత్రాల చెక్‌లిస్ట్ సహాయకుడు",
      subtitle: "ప్రభుత్వ పథకానికి దరఖాస్తు చేసే ముందు పత్రాలను సిద్ధం చేసుకోండి.",
      select: "ప్రభుత్వ పథకాన్ని ఎంచుకోండి",
      choose: "-- పథకాన్ని ఎంచుకోండి --",
      required: "అవసరమైన పత్రాలు",
      available: "మీ దగ్గర ఉన్న పత్రాలు",
      missing: "ఇంకా కావలసిన పత్రాలు",
      progress: "సిద్ధత పురోగతి",
      download: "చెక్‌లిస్ట్ డౌన్‌లోడ్ / ప్రింట్",
      back: "హోమ్‌కు తిరిగి వెళ్లండి",
      loading: "పథకాలను లోడ్ చేస్తోంది...",
      noDocuments: "ఈ పథకానికి సంబంధించిన నిర్దిష్ట పత్రాల సమాచారం ప్రస్తుతం అందుబాటులో లేదు.",
      officialNote: "తాజా పత్రాల వివరాల కోసం అధికారిక ప్రభుత్వ వెబ్‌సైట్ లేదా శాఖను సంప్రదించండి.",
      complete: "అభినందనలు! జాబితాలోని అన్ని పత్రాలను గుర్తించారు.",
      note: "పత్రాల అవసరాలు మారవచ్చు. తాజా వివరాల కోసం అధికారిక శాఖను సంప్రదించండి.",
      completed: "పూర్తయ్యాయి",
      remaining: "మిగిలినవి",
      documents: "పత్రాలు",
      loadError: "పథకాలను లోడ్ చేయలేకపోయాము. బ్యాకెండ్‌ను తనిఖీ చేయండి.",
      detailsError: "పత్రాల వివరాలను లోడ్ చేయలేకపోయాము.",
      printError: "పత్రాల సమాచారం అందుబాటులో ఉన్న పథకాన్ని ఎంచుకోండి.",
      uploadPhoto: "పాస్‌పోర్ట్ సైజు ఫోటో అప్‌లోడ్ చేయండి",
      replacePhoto: "ఫోటో మార్చండి",
      removePhoto: "ఫోటో తొలగించండి",
      photoUploaded: "ఫోటో విజయవంతంగా అప్‌లోడ్ చేయబడింది",
      photoHint: "JPG, JPEG లేదా PNG | గరిష్ట పరిమాణం: 2 MB",
      invalidPhoto: "దయచేసి JPG, JPEG లేదా PNG ఫోటోను ఎంచుకోండి.",
      largePhoto: "ఫోటో పరిమాణం 2 MB మించకూడదు.",
      photoPrivacy: "మీ ఫోటో మీ బ్రౌజర్‌లో మాత్రమే కనిపిస్తుంది. సర్వర్‌కు పంపబడదు.",
      uploadDocument: "పత్రాన్ని అప్‌లోడ్ చేయండి",
      replaceDocument: "పత్రాన్ని మార్చండి",
      removeDocument: "పత్రాన్ని తొలగించండి",
      documentUploaded: "పత్రం విజయవంతంగా అప్‌లోడ్ చేయబడింది",
      documentHint: "PDF, JPG, JPEG లేదా PNG | గరిష్ట పరిమాణం: 5 MB",
      invalidDocument: "దయచేసి PDF, JPG, JPEG లేదా PNG ఫైల్ ఎంచుకోండి.",
      largeDocument: "ఫైల్ పరిమాణం 5 MB మించకూడదు.",
      documentPrivacy: "మీ పత్రం ఈ బ్రౌజర్‌లోనే ఉంటుంది. సర్వర్‌కు పంపబడదు.",
      viewFile: "అప్‌లోడ్ చేసిన ఫైల్‌ను చూడండి",
      infoOnly: "ఈ సమాచారాన్ని దరఖాస్తు ఫారంలో నమోదు చేయండి. ప్రత్యేకంగా ఫైల్ అప్‌లోడ్ చేయాల్సిన అవసరం లేదు.",
      noticeOnly: "ఈ పథక మార్గదర్శకాలలో అందరికీ వర్తించే ప్రత్యేక పత్రాల అప్‌లోడ్ జాబితా లేదు. అవసరమైన పత్రాల కోసం మీ అంగన్‌వాడీ కార్యకర్తను లేదా సంబంధిత శాఖను సంప్రదించండి."
    },

    Hindi: {
      title: "दस्तावेज़ चेकलिस्ट सहायक",
      subtitle: "सरकारी योजना के लिए आवेदन करने से पहले दस्तावेज़ तैयार करें।",
      select: "सरकारी योजना चुनें",
      choose: "-- योजना चुनें --",
      required: "आवश्यक दस्तावेज़",
      available: "आपके पास उपलब्ध दस्तावेज़",
      missing: "बाकी दस्तावेज़",
      progress: "तैयारी की प्रगति",
      download: "चेकलिस्ट डाउनलोड / प्रिंट करें",
      back: "होम पर वापस जाएँ",
      loading: "योजनाएँ लोड हो रही हैं...",
      noDocuments: "इस योजना के लिए दस्तावेज़ों की विशिष्ट जानकारी फिलहाल उपलब्ध नहीं है।",
      officialNote: "नवीनतम दस्तावेज़ आवश्यकताओं के लिए आधिकारिक सरकारी वेबसाइट या विभाग देखें।",
      complete: "बधाई हो! आपने सूची के सभी दस्तावेज़ चिह्नित कर दिए हैं।",
      note: "दस्तावेज़ों की आवश्यकताएँ बदल सकती हैं। नवीनतम जानकारी के लिए आधिकारिक विभाग से पुष्टि करें।",
      completed: "पूर्ण",
      remaining: "शेष",
      documents: "दस्तावेज़",
      loadError: "योजनाएँ लोड नहीं हो सकीं। बैकएंड जाँचें।",
      detailsError: "दस्तावेज़ों की जानकारी लोड नहीं हो सकी।",
      printError: "कृपया ऐसी योजना चुनें जिसकी दस्तावेज़ जानकारी उपलब्ध हो।",
      uploadPhoto: "पासपोर्ट साइज फोटो अपलोड करें",
      replacePhoto: "फोटो बदलें",
      removePhoto: "फोटो हटाएँ",
      photoUploaded: "फोटो सफलतापूर्वक अपलोड हुई",
      photoHint: "JPG, JPEG या PNG | अधिकतम आकार: 2 MB",
      invalidPhoto: "कृपया JPG, JPEG या PNG फोटो चुनें।",
      largePhoto: "फोटो का आकार 2 MB से अधिक नहीं होना चाहिए।",
      photoPrivacy: "आपकी फोटो केवल ब्राउज़र में दिखाई जाती है। इसे सर्वर पर नहीं भेजा जाता।",
      uploadDocument: "दस्तावेज़ अपलोड करें",
      replaceDocument: "दस्तावेज़ बदलें",
      removeDocument: "दस्तावेज़ हटाएँ",
      documentUploaded: "दस्तावेज़ सफलतापूर्वक अपलोड हुआ",
      documentHint: "PDF, JPG, JPEG या PNG | अधिकतम आकार: 5 MB",
      invalidDocument: "कृपया PDF, JPG, JPEG या PNG फ़ाइल चुनें।",
      largeDocument: "फ़ाइल का आकार 5 MB से अधिक नहीं होना चाहिए।",
      documentPrivacy: "आपका दस्तावेज़ इसी ब्राउज़र में रहता है। इसे सर्वर पर नहीं भेजा जाता।",
      viewFile: "अपलोड की गई फ़ाइल देखें",
      infoOnly: "यह जानकारी आवेदन फॉर्म में भरें। अलग से कोई फ़ाइल अपलोड करने की आवश्यकता नहीं है।",
      noticeOnly: "योजना के दिशानिर्देशों में सभी लाभार्थियों के लिए एक समान दस्तावेज़ अपलोड सूची निर्धारित नहीं है। विशेष आवश्यकताओं के लिए अपनी आंगनवाड़ी कार्यकर्ता या संबंधित विभाग से संपर्क करें।"
    }
  };

  const t = translations[language];

  const getTranslatedSchemeName = (scheme) => {
    if (language === "English") return scheme.name;
    return schemeNameTranslations[String(scheme.id)]?.[language] || scheme.name;
  };

  const translateDocument = (document) => {
    if (language === "English") return document;
    return documentTranslations[document]?.[language] || document;
  };

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  useEffect(() => {
    return () => {
      Object.values(previewUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/schemes?limit=50`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Unable to load schemes.");
        }

        setSchemes(data.schemes || []);
      } catch (err) {
        console.error("Scheme loading error:", err);
        setError(t.loadError);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  const isPlaceholder = (text) => {
    const patterns = [
      /document requirements vary/i,
      /required documents depend on/i,
      /check the official source/i,
      /check the official department/i,
      /check the official scheme portal/i,
      /document information is not available/i
    ];

    return patterns.some((pattern) => pattern.test(text));
  };

  const parseDocuments = (value) => {
    if (!value) return [];

    let items = [];

    if (Array.isArray(value)) {
      items = value;
    } else if (typeof value === "string") {
      const cleaned = value.trim();

      if (!cleaned || isPlaceholder(cleaned)) return [];

      try {
        const parsed = JSON.parse(cleaned);
        items = Array.isArray(parsed) ? parsed : [cleaned];
      } catch {
        items = [cleaned];
      }
    } else {
      return [];
    }

    const result = [];

    const splitTopLevel = (input, delimiters) => {
      const parts = [];
      let current = "";
      let depth = 0;

      for (const char of input) {
        if (char === "(" || char === "[") depth++;
        else if (char === ")" || char === "]") depth = Math.max(0, depth - 1);

        if (depth === 0 && delimiters.includes(char)) {
          if (current.trim()) parts.push(current.trim());
          current = "";
        } else {
          current += char;
        }
      }

      if (current.trim()) parts.push(current.trim());
      return parts;
    };

    items.forEach((item) => {
      let text = String(item).trim();

      if (!text || isPlaceholder(text)) return;

      text = text.replace(/\.?\s*Additional documents may be required.*$/i, "");

      const hasSemicolons = splitTopLevel(text, [";"]).length > 1;

      let parts = hasSemicolons
        ? splitTopLevel(text, [";", "\n", "|"])
        : splitTopLevel(text, [",", ";", "\n", "|"]);

      if (!hasSemicolons && parts.length > 0) {
        parts = parts.flatMap((part, index) => {
          const cleanedPart = part.trim();

          if (index === parts.length - 1 && /\s+and\s+/i.test(cleanedPart)) {
            return cleanedPart.split(/\s+and\s+/i);
          }

          return [cleanedPart];
        });
      }

      parts.forEach((part) => {
        const document = part.replace(/^[-•\d.)\s]+/, "").trim();

        if (
          document &&
          !isPlaceholder(document) &&
          !result.some((existing) => existing.toLowerCase() === document.toLowerCase())
        ) {
          result.push(document);
        }
      });
    });

    const bankAccountIndex = result.findIndex((item) =>
      /\bbank account number\b/i.test(item)
    );

    const ifscIndex = result.findIndex((item) =>
      /\bIFSC(?:\s+code)?\b/i.test(item)
    );

    if (bankAccountIndex !== -1 && ifscIndex !== -1) {
      const insertIndex = Math.min(bankAccountIndex, ifscIndex);

      [bankAccountIndex, ifscIndex]
        .sort((a, b) => b - a)
        .forEach((index) => result.splice(index, 1));

      result.splice(insertIndex, 0, "Bank account details (account number and IFSC code)");
    }

    return result;
  };

  const isPhotoDocument = (document) => {
    return /\b(passport[\s-]*size\s+(photo|photograph)|passport\s+(photo|photograph)|applicant\s+(photo|photograph))\b/i.test(document);
  };

  const isInformationOnlyDocument = (document) => {
    return /\b(bank account number|bank account details|IFSC(?:\s+code)?|mobile number|phone number|contact number|Aadhaar number|no universal beneficiary document-upload checklist|pregnancy registration|antenatal care|ANC details|childbirth|postnatal health details|local residence details)\b/i.test(document);
  };

  const isNoUniversalChecklistNotice = (document) => {
    return /no universal beneficiary document-upload checklist/i.test(document);
  };

  const clearUploadedDocuments = () => {
    Object.values(previewUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));

    previewUrlsRef.current = {};
    setUploadedDocuments({});
    setUploadErrors({});
    documentInputRefs.current = {};
  };

  const handleSchemeChange = async (schemeId) => {
    setSelectedScheme(schemeId);
    setDocuments([]);
    setCheckedDocuments([]);

    setPhotoFile(null);
    setPhotoPreview("");
    setPhotoError("");

    clearUploadedDocuments();
    setError("");

    if (photoInputRef.current) photoInputRef.current.value = "";
    if (!schemeId) return;

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/schemes/${schemeId}`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("Unable to load scheme details.");
      }

      setDocuments(parseDocuments(data.scheme.documents_required));
    } catch (err) {
      console.error("Document loading error:", err);
      setError(t.detailsError);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError("");

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setPhotoError(t.invalidPhoto);
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError(t.largePhoto);
      event.target.value = "";
      return;
    }

    const preview = URL.createObjectURL(file);

    setPhotoFile(file);
    setPhotoPreview(preview);

    const photoDocument = documents.find(isPhotoDocument);

    if (photoDocument) {
      setCheckedDocuments((previous) =>
        previous.includes(photoDocument) ? previous : [...previous, photoDocument]
      );
    }
  };

  const removePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview("");
    setPhotoError("");

    if (photoInputRef.current) photoInputRef.current.value = "";

    const photoDocument = documents.find(isPhotoDocument);

    if (photoDocument) {
      setCheckedDocuments((previous) =>
        previous.filter((item) => item !== photoDocument)
      );
    }
  };

  const handleDocumentUpload = (event, document) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadErrors((previous) => ({ ...previous, [document]: "" }));

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setUploadErrors((previous) => ({ ...previous, [document]: t.invalidDocument }));
      event.target.value = "";
      return;
    }

    if (file.size > MAX_DOCUMENT_SIZE) {
      setUploadErrors((previous) => ({ ...previous, [document]: t.largeDocument }));
      event.target.value = "";
      return;
    }

    if (previewUrlsRef.current[document]) {
      URL.revokeObjectURL(previewUrlsRef.current[document]);
    }

    const previewUrl = URL.createObjectURL(file);
    previewUrlsRef.current[document] = previewUrl;

    setUploadedDocuments((previous) => ({
      ...previous,
      [document]: { file, previewUrl }
    }));

    setCheckedDocuments((previous) =>
      previous.includes(document) ? previous : [...previous, document]
    );
  };

  const removeDocument = (document) => {
    if (previewUrlsRef.current[document]) {
      URL.revokeObjectURL(previewUrlsRef.current[document]);
      delete previewUrlsRef.current[document];
    }

    setUploadedDocuments((previous) => {
      const updated = { ...previous };
      delete updated[document];
      return updated;
    });

    setUploadErrors((previous) => ({ ...previous, [document]: "" }));

    if (documentInputRefs.current[document]) {
      documentInputRefs.current[document].value = "";
    }

    setCheckedDocuments((previous) =>
      previous.filter((item) => item !== document)
    );
  };

  const toggleDocument = (document) => {
    setCheckedDocuments((previous) =>
      previous.includes(document)
        ? previous.filter((item) => item !== document)
        : [...previous, document]
    );
  };

  const completedCount = checkedDocuments.filter((document) =>
    documents.includes(document)
  ).length;

  const remainingDocuments = Math.max(0, documents.length - completedCount);

  const progress = documents.length > 0
    ? Math.round((completedCount / documents.length) * 100)
    : 0;

  const downloadChecklist = async () => {
  if (!selectedScheme || documents.length === 0 || !checklistRef.current) {
    alert(t.printError);
    return;
  }

  const options = {
    margin: 10,
    filename: `${selectedSchemeName.replace(/[^a-zA-Z0-9]/g, "_")}_Checklist.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait"
    }
  };

  try {
    await html2pdf()
      .set(options)
      .from(checklistRef.current)
      .save();
  } catch (error) {
    console.error("PDF download failed:", error);
    alert("Unable to download the checklist. Please try again.");
  }
};

  const selectedSchemeDetails = schemes.find(
    (scheme) => String(scheme.id) === String(selectedScheme)
  );

  const selectedSchemeName = selectedSchemeDetails
    ? getTranslatedSchemeName(selectedSchemeDetails)
    : "";

  return (
    <div className="document-checklist-page">
      <header className="document-header">
        <div className="document-brand">
          <div className="document-logo">S</div>
          <div>
            <h2>Sahayak AI</h2>
            <span>Document Preparation Assistant</span>
          </div>
        </div>

        <div className="document-header-actions">
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="English">English</option>
            <option value="Telugu">తెలుగు</option>
            <option value="Hindi">हिन्दी</option>
          </select>

          {onBackHome && (
            <button onClick={onBackHome}>← {t.back}</button>
          )}
        </div>
      </header>

      <main className="document-main">
        <section className="document-intro">
          <div className="document-icon">📋</div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </section>

        <section className="document-selector">
          <label>{t.select}</label>

          <select
            value={selectedScheme}
            onChange={(e) => handleSchemeChange(e.target.value)}
          >
            <option value="">{t.choose}</option>

            {schemes.map((scheme) => (
              <option key={scheme.id} value={scheme.id}>
                {getTranslatedSchemeName(scheme)}
              </option>
            ))}
          </select>

          {loading && <p className="document-status">{t.loading}</p>}
          {error && <p className="document-error">{error}</p>}
        </section>

        {selectedScheme && !loading && documents.length > 0 && (
          <section className="document-results" ref={checklistRef}>
            <div className="document-scheme-heading">
              <h2>{selectedSchemeName}</h2>
              <span>{documents.length} {t.documents}</span>
            </div>

            <div className="document-stats">
              <div className="document-stat-card">
                <h3>{completedCount}</h3>
                <p>{t.available}</p>
              </div>

              <div className="document-stat-card">
                <h3>{remainingDocuments}</h3>
                <p>{t.missing}</p>
              </div>

              <div className="document-stat-card">
                <h3>{progress}%</h3>
                <p>{t.progress}</p>
              </div>
            </div>

            <div className="document-progress-section">
              <div className="document-progress-track">
                <div
                  className="document-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <strong>{progress}% {t.completed}</strong>
            </div>

            <div className="document-list">
              <h3>📄 {t.required}</h3>

              {documents.map((document, index) => {
                const isPhoto = isPhotoDocument(document);
                const isInformationOnly = isInformationOnlyDocument(document);
                const isNotice = isNoUniversalChecklistNotice(document);
                const isChecked = checkedDocuments.includes(document);
                const uploaded = uploadedDocuments[document];

                return (
                  <div
                    key={`${index}-${document}`}
                    className={`document-item ${isChecked ? "document-checked" : ""}`}
                  >
                    <label className="document-item-label">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDocument(document)}
                      />

                      <span>{translateDocument(document)}</span>

                      <span className="document-check-icon">
                        {isChecked ? "✓" : ""}
                      </span>
                    </label>

                    {isPhoto && (
                      <div style={uploadPanelStyle}>
                        <input
                          ref={photoInputRef}
                          type="file"
                          accept="image/jpeg,image/png"
                          onChange={handlePhotoUpload}
                          style={{ display: "none" }}
                        />

                        {photoPreview ? (
                          <div>
                            <img
                              src={photoPreview}
                              alt="Uploaded applicant photograph"
                              style={photoPreviewStyle}
                            />

                            <p style={successTextStyle}>✓ {t.photoUploaded}</p>

                            <button
                              type="button"
                              onClick={() => photoInputRef.current?.click()}
                              style={photoButtonStyle}
                            >
                              {t.replacePhoto}
                            </button>

                            <button
                              type="button"
                              onClick={removePhoto}
                              style={removeButtonStyle}
                            >
                              {t.removePhoto}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => photoInputRef.current?.click()}
                            style={photoButtonStyle}
                          >
                            📷 {t.uploadPhoto}
                          </button>
                        )}

                        <p style={hintStyle}>{t.photoHint}</p>
                        <p style={privacyStyle}>{t.photoPrivacy}</p>

                        {photoError && <p style={errorTextStyle}>{photoError}</p>}
                      </div>
                    )}

                    {!isPhoto && isInformationOnly && (
                      <p className="document-note">
                        {isNotice ? t.noticeOnly : t.infoOnly}
                      </p>
                    )}

                    {!isPhoto && !isInformationOnly && (
                      <div style={uploadPanelStyle}>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          style={{ display: "none" }}
                          ref={(element) => {
                            documentInputRefs.current[document] = element;
                          }}
                          onChange={(event) => handleDocumentUpload(event, document)}
                        />

                        {uploaded ? (
                          <div>
                            <p style={successTextStyle}>✓ {t.documentUploaded}</p>
                            <p style={fileNameStyle}>📎 {uploaded.file.name}</p>

                            {uploaded.file.type.startsWith("image/") && (
                              <img
                                src={uploaded.previewUrl}
                                alt={`Preview of ${document}`}
                                style={documentPreviewStyle}
                              />
                            )}

                            {uploaded.file.type === "application/pdf" && (
                              <a
                                href={uploaded.previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={fileLinkStyle}
                              >
                                📄 {t.viewFile}
                              </a>
                            )}

                            <div style={{ marginTop: "10px" }}>
                              <button
                                type="button"
                                onClick={() => documentInputRefs.current[document]?.click()}
                                style={photoButtonStyle}
                              >
                                {t.replaceDocument}
                              </button>

                              <button
                                type="button"
                                onClick={() => removeDocument(document)}
                                style={removeButtonStyle}
                              >
                                {t.removeDocument}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => documentInputRefs.current[document]?.click()}
                            style={photoButtonStyle}
                          >
                            📎 {t.uploadDocument}
                          </button>
                        )}

                        <p style={hintStyle}>{t.documentHint}</p>
                        <p style={privacyStyle}>{t.documentPrivacy}</p>

                        {uploadErrors[document] && (
                          <p style={errorTextStyle}>{uploadErrors[document]}</p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {progress === 100 && (
              <div className="document-success">🎉 {t.complete}</div>
            )}

            <div className="document-action-buttons">
  <button
    type="button"
    className="document-download-btn"
    onClick={downloadChecklist}
  >
    📥 {t.download}
  </button>

  <button
    type="button"
    className="document-download-btn"
    onClick={() => window.print()}
  >
    🖨️ {t.print}
  </button>
</div>

            <p className="document-note">ℹ️ {t.note}</p>
          </section>
        )}

        {selectedScheme && !loading && documents.length === 0 && !error && (
          <div className="document-empty">
            <p>📂 {t.noDocuments}</p>
            <p>{t.officialNote}</p>
          </div>
        )}
      </main>
    </div>
  );
}

const photoButtonStyle = {
  padding: "10px 16px",
  border: "none",
  borderRadius: "7px",
  background: "#2563eb",
  color: "#ffffff",
  cursor: "pointer",
  fontWeight: "600",
  marginRight: "8px",
  marginBottom: "8px"
};

const removeButtonStyle = {
  ...photoButtonStyle,
  background: "#dc2626"
};

const uploadPanelStyle = {
  marginLeft: "32px",
  marginTop: "12px",
  marginBottom: "12px"
};

const photoPreviewStyle = {
  width: "120px",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px",
  border: "2px solid #16a34a",
  display: "block",
  marginBottom: "10px"
};

const documentPreviewStyle = {
  maxWidth: "180px",
  maxHeight: "180px",
  objectFit: "contain",
  borderRadius: "8px",
  border: "1px solid #cbd5e1",
  display: "block",
  marginTop: "10px"
};

const successTextStyle = {
  color: "#16a34a",
  fontWeight: "600",
  marginBottom: "10px"
};

const hintStyle = {
  fontSize: "12px",
  marginTop: "8px"
};

const privacyStyle = {
  fontSize: "12px",
  color: "#64748b"
};

const errorTextStyle = {
  color: "#dc2626",
  fontSize: "13px"
};

const fileNameStyle = {
  fontSize: "13px",
  color: "#334155",
  overflowWrap: "anywhere"
};

const fileLinkStyle = {
  display: "inline-block",
  marginTop: "8px",
  color: "#2563eb",
  fontWeight: "600"
};

export default DocumentChecklist;
