


const SCAMS = {
  phishing: {
    videoCaption: "▶ Video demo goes here (fake vs. real login page)",
    tips: [
      "Check the sender's actual email address, not just the display name",
      "Hover before you click — see where the link really goes",
      "HTTPS is a signal, not a guarantee — fake sites can have it too",
      "When in doubt, open the site yourself by typing the address, don't click the link"
    ],
    solution: `Already clicked or entered details? Change your passwords right
      away and turn on two-factor authentication. Report it so the
      funds/account can potentially be frozen fast.`,
    lang: {
      en: {
        title: "Phishing",
        explanation: `Real example: an email or SMS claims to be from the Income Tax
          Department, saying you have a refund waiting — with a link to a
          page that looks exactly like the real site. Enter your details there,
          and a scammer now has them. It's like a fake ID card at the door:
          looks legit, isn't.`
      },
      hi: {
        title: "फिशिंग",
        explanation: `असली उदाहरण: एक ईमेल या SMS आता है जो Income Tax डिपार्टमेंट का बताया
          जाता है, कहता है कि आपका रिफंड बाकी है — साथ में एक लिंक जो बिल्कुल
          असली वेबसाइट जैसा दिखता है। वहाँ डिटेल्स डालते ही स्कैमर के पास पहुँच
          जाती हैं। यह वैसा ही है जैसे कोई दरवाज़े पर नकली ID दिखा दे: दिखने में
          असली, पर है नहीं।`
      },
      mr: {
        title: "फिशिंग",
        explanation: `खरं उदाहरण: एक ईमेल किंवा SMS येतो जो Income Tax खात्याचा असल्याचं
          सांगतो, म्हणतो तुमचा रिफंड बाकी आहे — सोबत एक लिंक जी अगदी खऱ्या
          वेबसाइटसारखी दिसते. तिथे माहिती भरली की ती स्कॅमरकडे जाते. हे अगदी
          दारावर बनावट ID दाखवण्यासारखं आहे: दिसायला खरं, प्रत्यक्षात नाही.`
      }
    }
  },

  otp: {
    videoCaption: "▶ Video demo goes here (fake \"bank KYC\" call script)",
    tips: [
      "No bank, company, or delivery agent ever needs your OTP on a call",
      "Knowing your name, card number, or bank name doesn't make a caller legitimate",
      "Real KYC updates happen at the branch, app, or official website — never by phone dictation",
      "Hang up and call your bank back on the number printed on your card, not one the caller gives you"
    ],
    solution: `Already shared it? Call your bank immediately to block the card/
      account, then file a report — the faster it's reported, the better
      the chance the money gets frozen before it moves.`,
    lang: {
      en: {
        title: "OTP Fraud",
        explanation: `Real example: someone calls saying they're from your bank, tells you
          your KYC needs updating right now, and asks you to read out the OTP
          that just landed on your phone. That OTP is like your house key —
          no bank, company, or "verification team" ever needs it from you over
          a call.`
      },
      hi: {
        title: "OTP धोखाधड़ी",
        explanation: `असली उदाहरण: कोई कॉल करके कहता है कि वो आपके बैंक से बोल रहा है, बताता
          है कि आपका KYC अभी अपडेट करना है, और आपसे कहता है कि जो OTP अभी आपके
          फोन पर आया है वो बता दो। वो OTP आपकी घर की चाबी जैसा है — कोई भी बैंक,
          कंपनी या "वेरिफिकेशन टीम" कभी कॉल पर आपसे OTP नहीं मांगती।`
      },
      mr: {
        title: "OTP फसवणूक",
        explanation: `खरं उदाहरण: कोणीतरी कॉल करून सांगतो की तो तुमच्या बँकेतून बोलतोय, म्हणतो
          तुमचं KYC आत्ताच अपडेट करायचंय, आणि तुमच्या फोनवर आत्ताच आलेला OTP
          सांगायला सांगतो. तो OTP म्हणजे तुमच्या घराची किल्ली आहे — कोणतीही बँक,
          कंपनी किंवा "व्हेरिफिकेशन टीम" कधीही कॉलवर OTP मागत नाही.`
      }
    }
  },

  video: {
    videoCaption: "▶ Video demo goes here (deepfake call impersonating a relative asking for urgent money)",
    tips: [
      "A face and voice on a call is no longer proof of identity — deepfakes can clone both",
      "Always hang up and call the person back on their known, saved number",
      "Agree on a family \"safe word\" beforehand for real emergencies",
      "Never send money based on urgency alone — verify through a second channel first"
    ],
    solution: `Already sent money to a deepfake call scam? Contact your bank immediately to
      flag the transaction, and report it right away on 1930 / cybercrime.gov.in so
      recovery chances stay as high as possible.`,
  
    lang: {
      en: {
    title: "Video Call Scam",
    explanation: `Real example: scammers use deepfake AI to clone the face and voice
      of someone you trust — a relative, friend, or even your boss — from a
      short video/audio clip scraped off social media. They then call you
      "live," panicking and demanding urgent money for a fake emergency.
      Always hang up and call the person back on their known number before
      acting — a face and voice on screen is no longer proof it's really them.`
  },
  hi: {
    title: "वीडियो कॉल स्कैम",
    explanation: `असली उदाहरण: स्कैमर्स सोशल मीडिया से लिए गए किसी छोटे वीडियो/ऑडियो
      क्लिप का इस्तेमाल करके डीपफेक AI से आपके किसी भरोसेमंद व्यक्ति — रिश्तेदार,
      दोस्त, या बॉस — का चेहरा और आवाज़ क्लोन कर लेते हैं। फिर वे "लाइव" कॉल
      करके किसी नकली इमरजेंसी के नाम पर जल्दी पैसे मांगते हैं। कॉल काटकर
      हमेशा उस व्यक्ति को उनके जाने-पहचाने नंबर पर वापस कॉल करके पुष्टि करें —
      स्क्रीन पर चेहरा और आवाज़ अब असली होने का सबूत नहीं है।`
  },
  mr: {
    title: "व्हिडिओ कॉल घोटाळा",
    explanation: `खरं उदाहरण: स्कॅमर्स सोशल मीडियावरून घेतलेल्या एका छोट्या व्हिडिओ/ऑडिओ
      क्लिपचा वापर करून डीपफेक AI च्या मदतीने तुमच्या ओळखीच्या व्यक्तीचा — नातेवाईक,
      मित्र, किंवा बॉसचा — चेहरा आणि आवाज क्लोन करतात. मग ते "लाइव्ह" कॉल करून
      खोट्या इमर्जन्सीच्या नावाखाली तातडीने पैसे मागतात. कॉल बंद करून त्या
      व्यक्तीला त्यांच्या ओळखीच्या नंबरवर परत कॉल करून खात्री करा — स्क्रीनवरचा
      चेहरा आणि आवाज आता खरं असल्याचा पुरावा राहिलेला नाही.`
  }
    }
  },

  job: {
    videoCaption: "▶ Video demo goes here (fake job offer + upfront fee request)",
    tips: [
      "A genuine employer never asks you to pay to get hired or \"confirm\" a job",
      "Verify the company through its official website or LinkedIn, not just the message",
      "Be suspicious of high pay for very little work — that's the bait",
      "Never share bank details, Aadhaar, or ID documents for a \"registration process\""
    ],
    solution: `Already paid a fee? Contact your bank to flag the transaction,
      save the chat/screenshots as proof, and report it right away —
      the sooner it's reported, the better the recovery chances.`,
    lang: {
      en: {
        title: "Fake Job Offers",
        explanation: `Real example: a message says "Congratulations! You're selected for
          a work-from-home job — pay ₹500 registration fee to confirm."
          A real company pays you, it never asks you to pay first. If a job
          asks for money before you've even started, it isn't a job.`
      },
      hi: {
        title: "फर्जी जॉब ऑफर",
        explanation: `असली उदाहरण: एक मैसेज आता है "बधाई हो! आप work-from-home job के लिए
          select हुए हैं — confirm करने के लिए ₹500 registration fee भरें।"
          असली कंपनी आपको पैसे देती है, कभी पहले पैसे नहीं मांगती। अगर job
          शुरू होने से पहले ही पैसे मांगे जा रहे हैं, तो वो job है ही नहीं।`
      },
      mr: {
        title: "बनावट नोकरी ऑफर",
        explanation: `खरं उदाहरण: एक मेसेज येतो "अभिनंदन! तुमची work-from-home job साठी निवड
          झाली आहे — कन्फर्म करण्यासाठी ₹500 registration fee भरा."
          खरी कंपनी तुम्हाला पैसे देते, कधीही आधी पैसे मागत नाही. जर नोकरी
          सुरू होण्याआधीच पैसे मागितले जात असतील, तर ती नोकरीच नाही.`
      }
    }
  },

  social: {
    videoCaption: "▶ Video demo goes here (hacked account sending urgent money request)",
    tips: [
      "Always verify by call or video call before sending money to a \"friend\" asking urgently",
      "Turn on two-factor authentication on every social media account",
      "Don't reuse the same password across platforms",
      "If your own account logs you out suddenly or posts things you didn't post, change your password immediately"
    ],
    solution: `Account hacked or a contact asked you for money oddly? Report the
      compromised account to the platform, warn your contacts it's not you,
      turn on 2FA, and report to the helpline if any money was lost.`,
    lang: {
      en: {
        title: "Social Media Hacking",
        explanation: `Real example: a friend's WhatsApp or Instagram gets hacked, and the
          scammer messages their contacts saying "Bhai urgent hai, ₹2000 bhej de."
          It's not your friend — it's someone controlling their account. A quick
          call to the real person clears this up in seconds.`
      },
      hi: {
        title: "सोशल मीडिया हैकिंग",
        explanation: `असली उदाहरण: किसी दोस्त का WhatsApp या Instagram हैक हो जाता है, और
          स्कैमर उसके contacts को मैसेज करता है "भाई urgent है, ₹2000 भेज दे।"
          यह आपका दोस्त नहीं है — कोई और उसका account चला रहा है। असली इंसान
          को एक कॉल करके यह seconds में पता चल जाता है।`
      },
      mr: {
        title: "सोशल मीडिया हॅकिंग",
        explanation: `खरं उदाहरण: मित्राचं WhatsApp किंवा Instagram हॅक होतं, आणि स्कॅमर
          त्याच्या contacts ना मेसेज करतो "भाऊ urgent आहे, ₹2000 पाठव."
          हा तुमचा मित्र नाही — कोणीतरी दुसरं त्याचं account चालवत आहे. खऱ्या
          माणसाला एक कॉल केल्यास हे सेकंदात कळतं.`
      }
    }
  }
};

function renderScamCard(){
  const card = document.querySelector('.scam-card');
  if(!card) return;
  const scamId = card.dataset.scam;
  const data = SCAMS[scamId];
  if(!data) return;

  const videoSlot = document.getElementById('video-slot');
if(videoSlot && !videoSlot.querySelector('video')) {
  videoSlot.textContent = data.videoCaption;
}

  const tipsList = document.getElementById('tips-list');
  if(tipsList){
    tipsList.innerHTML = '';
    data.tips.forEach(tip => {
      const li = document.createElement('li');
      li.textContent = tip;
      tipsList.appendChild(li);
    });
  }

  const solutionText = document.getElementById('solution-text');
  if(solutionText) solutionText.textContent = data.solution;

  setLanguage(scamId, 'en');

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setLanguage(scamId, btn.dataset.lang);
    });
  });
}

function setLanguage(scamId, lang){
  const data = SCAMS[scamId].lang[lang];
  const titleEl = document.getElementById('title');
  const explanationEl = document.getElementById('explanation-text');
  if(titleEl) titleEl.textContent = data.title;
  if(explanationEl) explanationEl.textContent = data.explanation;
}

document.addEventListener('DOMContentLoaded', renderScamCard);