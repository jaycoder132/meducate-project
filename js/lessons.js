
// =========================================
// MEDUCATE 2.0 - EDUCATIONAL CONTENT
// Barangay CAA, Las Pinas City
// =========================================

// ENGLISH LEARNING MODULES

const englishTopics = {

  // MODULE 01 - HYPERTENSION

  hypertension: {
    title: "Understanding Hypertension",

    description:
      "Learn how to understand and manage high blood pressure.",

    lessons: [
      {
        title: "Understanding Your Blood Pressure",

        text:
          "Hypertension means that the pressure inside your blood vessels remains too high over time. It can affect your health even when you feel well.",

        points: [
          "The upper number is called systolic blood pressure.",
          "The lower number is called diastolic blood pressure.",
          "High blood pressure may occur without noticeable symptoms.",
          "Uncontrolled hypertension can damage the heart, brain, and kidneys."
        ],

        tip:
          "Do not rely on headaches or dizziness to determine whether your blood pressure is high. Have it measured properly."
      },

      {
        title: "Monitoring Your Blood Pressure",

        text:
          "Regular blood pressure monitoring helps you and your healthcare professional understand your condition.",

        points: [
          "Rest quietly for at least five minutes before measuring.",
          "Sit with your back supported and feet flat on the floor.",
          "Support your arm at heart level.",
          "Use an appropriately sized upper-arm cuff.",
          "Record your readings and discuss them with your healthcare professional."
        ],

        tip:
          "You may ask your local health center about blood pressure monitoring and consultation services."
      },

      {
        title: "Warning Signs and Seeking Help",

        text:
          "Hypertension requires ongoing attention. Certain symptoms may indicate a serious medical emergency.",

        points: [
          "Seek emergency care for sudden chest pain or difficulty breathing.",
          "Sudden facial drooping, weakness, or difficulty speaking may indicate a stroke.",
          "A very high reading around 180/120 mmHg or above with concerning symptoms requires emergency care.",
          "Very high readings without symptoms also require prompt professional guidance.",
          "Continue following your individualized treatment plan."
        ],

        tip:
          "Do not wait for an online remedy to work when emergency symptoms are present."
      }
    ],

    question: {
      text:
        "A resident feels healthy despite repeatedly elevated blood pressure readings. What should the resident do?",

      options: [
        "Ignore the readings because there are no symptoms.",
        "Record the readings and consult a healthcare professional.",
        "Take another person's maintenance medicine."
      ],

      correct: 1,

      explanation:
        "High blood pressure may have no symptoms. Repeated elevated readings require appropriate professional assessment."
    }
  },


  // MODULE 02 - HEALTHY FILIPINO LIFESTYLE

  diabetes: {
    title: "Healthy Filipino Lifestyle",

    description:
      "Discover practical Filipino lifestyle choices that support blood pressure management.",

    lessons: [
      {
        title: "Making Healthier Filipino Food Choices",

        text:
          "Healthy eating does not mean giving up all your favorite Filipino dishes. Small changes in preparation and portion sizes can support better health.",

        points: [
          "Include vegetables such as pechay, malunggay, and kangkong.",
          "Choose fresh fish and other appropriate protein sources.",
          "Enjoy fruits as part of a balanced diet.",
          "Choose grilled, steamed, or boiled dishes more often.",
          "Limit highly processed and heavily salted foods."
        ],

        tip:
          "Try preparing tinola with less added salt or patis, while using ginger and other herbs for flavor."
      },

      {
        title: "Understanding Sodium in Filipino Foods",

        text:
          "Sodium is found in salt and many processed foods. Consuming too much sodium can contribute to elevated blood pressure.",

        points: [
          "Use less patis, toyo, bagoong, and table salt.",
          "Limit heavily salted dried fish and processed meats.",
          "Check the sodium content of instant noodles and canned products.",
          "Compare sodium amounts on nutrition labels.",
          "Use calamansi, garlic, herbs, and spices to add flavor."
        ],

        tip:
          "Calamansi may add flavor to food, but it is not a replacement for hypertension medication."
      },

      {
        title: "Building Healthy Daily Habits",

        text:
          "Consistent lifestyle habits can support blood pressure control alongside appropriate medical treatment.",

        points: [
          "Try regular walking or other suitable physical activities.",
          "Gradually work toward an activity routine appropriate for your health.",
          "Avoid smoking and tobacco products.",
          "Limit or avoid alcoholic drinks.",
          "Get adequate rest and attend scheduled health consultations."
        ],

        tip:
          "Choose activities that are safe for your condition and discuss exercise limitations with your healthcare professional."
      }
    ],

    question: {
      text:
        "Which Filipino food preparation is a better choice for reducing sodium intake?",

      options: [
        "Adding extra patis and bagoong to every meal.",
        "Eating instant noodles with the entire seasoning packet every day.",
        "Preparing fresh fish and vegetables with less added salt."
      ],

      correct: 2,

      explanation:
        "Fresh foods prepared with less added salt can help reduce sodium intake."
    }
  },


  // MODULE 03 - MEDICATION SAFETY

  medication: {
    title: "Medication Safety",

    description:
      "Understand how to use prescribed maintenance medicines safely.",

    lessons: [
      {
        title: "Understanding Maintenance Medication",

        text:
          "Maintenance medicines help manage long-term health conditions. They should be taken according to the instructions provided by your healthcare professional.",

        points: [
          "Know the name of your prescribed medicine.",
          "Understand when and how it should be taken.",
          "Follow the prescribed dose.",
          "Ask about possible side effects.",
          "Do not share prescription medicines with others."
        ],

        tip:
          "Bring your medication list when visiting your health center, physician, or pharmacist."
      },

      {
        title: "Avoiding Medication Errors",

        text:
          "Medication errors may occur when instructions are misunderstood or medicines are taken incorrectly.",

        points: [
          "Read the medication label carefully.",
          "Check the expiration date.",
          "Use reminders or a written medication schedule.",
          "Ask a pharmacist what to do when a dose is missed.",
          "Do not change your dose without professional guidance."
        ],

        tip:
          "Never automatically double your next dose after missing a medicine."
      },

      {
        title: "Herbal Remedies and Online Claims",

        text:
          "Some online advertisements promote herbal products as replacements for prescribed treatment. These claims require careful evaluation.",

        points: [
          "Natural products are not automatically safe.",
          "Herbal supplements may interact with medicines.",
          "Testimonials do not establish medical effectiveness.",
          "Consult a healthcare professional before using supplements.",
          "Do not discontinue prescribed treatment based on social media advice."
        ],

        tip:
          "Verify health product claims before purchasing or using a product."
      }
    ],

    question: {
      text:
        "A neighbor recommends stopping maintenance medicine and using an herbal drink instead. What is the safest response?",

      options: [
        "Stop the prescribed medicine immediately.",
        "Consult a healthcare professional before making changes.",
        "Take extra medicine together with the herbal drink."
      ],

      correct: 1,

      explanation:
        "Treatment changes and possible medicine interactions should be discussed with a qualified healthcare professional."
    }
  },


  // MODULE 04 - DIGITAL HEALTH LITERACY

  literacy: {
    title: "Digital Health Literacy",

    description:
      "Develop the skills to evaluate health information found online.",

    lessons: [
      {
        title: "Understanding Health Misinformation",

        text:
          "Health misinformation refers to inaccurate or misleading information that may influence healthcare decisions.",

        points: [
          "Misleading claims may appear on Facebook and other social media platforms.",
          "Forwarded messages are not automatically reliable.",
          "Popular posts may still contain inaccurate information.",
          "Personal testimonials are not the same as scientific evidence.",
          "Unverified information may encourage unsafe decisions."
        ],

        tip:
          "Pause and verify before believing or sharing a health claim."
      },

      {
        title: "Recognizing Warning Signs",

        text:
          "Before trusting online medical advice, examine the information and identify possible warning signs.",

        points: [
          "Promises of guaranteed or instant cures.",
          "Missing author or organization details.",
          "No credible scientific references.",
          "Pressure to purchase a health product immediately.",
          "Advice to stop prescribed medical treatment."
        ],

        tip:
          "A professional-looking website or advertisement is not proof that its claims are accurate."
      },

      {
        title: "Verifying Health Information",

        text:
          "Reliable health decisions begin with checking the information you receive and discussing important concerns with healthcare professionals.",

        points: [
          "Identify the author or responsible organization.",
          "Check the publication or review date.",
          "Look for supporting medical evidence.",
          "Compare the claim with credible health resources.",
          "Consult a healthcare professional before changing treatment."
        ],

        tip:
          "Use credible resources such as WHO, DOH, and MedlinePlus when checking health information."
      }
    ],

    question: {
      text:
        "A Facebook post claims that hypertension can be cured in three days. What should you do first?",

      options: [
        "Share it because many people liked the post.",
        "Purchase the advertised product immediately.",
        "Check the source and evidence before trusting the claim."
      ],

      correct: 2,

      explanation:
        "Extraordinary medical claims require verification using reliable evidence and professional guidance."
    }
  }

};


// =========================================
// MEDUCATE 2.0 - FILIPINO LEARNING MODULES
// Simplified Community Health Education
// Barangay CAA, Las Pinas City
// =========================================

const filipinoTopics = {

  // MODULE 01 - HYPERTENSION

  hypertension: {
    title: "Pag-unawa sa Hypertension (High Blood)",

    description:
      "Alamin kung ano ang hypertension, paano ito bantayan, at paano mapangangalagaan ang iyong kalusugan.",

    lessons: [
      {
        title: "Ano ang Hypertension?",

        text:
          "Ang hypertension, na karaniwang tinatawag na high blood, ay isang kondisyon kung saan nananatiling mataas ang presyon ng dugo. Kahit wala kang nararamdamang sintomas, maaari pa rin itong makasama sa iyong kalusugan.",

        points: [
          "Ang systolic pressure o itaas na numero ay ang presyon ng dugo habang tumitibok ang puso.",
          "Ang diastolic pressure o ibabang numero ay ang presyon ng dugo habang nagpapahinga ang puso sa pagitan ng mga tibok.",
          "Maaaring may hypertension ang isang tao kahit wala siyang nararamdamang sintomas.",
          "Kapag hindi nakokontrol, maaaring mapinsala ang puso, utak, at bato."
        ],

        tip:
          "Hindi sapat na basehan ang pananakit ng ulo o pagkahilo upang malaman kung mataas ang iyong hypertension. Mahalagang magpasukat ng blood pressure nang tama."
      },

      {
        title: "Tamang Pagsukat ng Blood Pressure",

        text:
          "Ang regular na pagsukat ng blood pressure ay nakatutulong upang malaman kung maayos na nakokontrol ang iyong hypertension.",

        points: [
          "Magpahinga nang hindi bababa sa limang minuto bago magsukat.",
          "Umupo nang maayos, nakasandal ang likod at nakalapat ang mga paa sa sahig.",
          "Ipatong ang braso sa mesa nang kapantay ng puso.",
          "Gumamit ng cuff o pambalot sa braso na tama ang sukat.",
          "Isulat ang resulta at ipakita ito sa iyong doktor o nars."
        ],

        tip:
          "Maaari kang magtanong sa inyong barangay health center tungkol sa pagsukat ng blood pressure at konsultasyon."
      },

      {
        title: "Mga Babala at Kailan Dapat Humingi ng Tulong",

        text:
          "May mga sintomas na maaaring senyales ng malubhang problema sa kalusugan. Mahalagang malaman kung kailan dapat humingi agad ng tulong medikal.",

        points: [
          "Humingi agad ng emergency na tulong kapag may biglaang pananakit ng dibdib o hirap sa paghinga.",
          "Ang biglaang pagtabingi ng mukha, panghihina ng isang bahagi ng katawan, o hirap sa pagsasalita ay maaaring senyales ng stroke.",
          "Kung ang blood pressure ay nasa 180/120 mmHg o mas mataas at may nakababahalang sintomas, humingi agad ng emergency na tulong.",
          "Kung napakataas ng blood pressure kahit walang sintomas, magpahinga, sukatin muli, at humingi agad ng payo sa doktor kung nananatili itong mataas.",
          "Patuloy na sundin ang planong paggamot na ibinigay ng iyong doktor."
        ],

        tip:
          "Kung may sintomas ng emergency, huwag ipagpaliban ang paghingi ng tulong dahil lamang sa paghihintay sa epekto ng herbal na gamot o online na remedyo."
      }
    ],

    question: {
      text:
        "Paulit-ulit na mataas ang blood pressure ng isang residente kahit maayos ang kanyang pakiramdam. Ano ang dapat niyang gawin?",

      options: [
        "Balewalain ito dahil wala naman siyang nararamdaman.",
        "Isulat ang resulta at kumonsulta sa doktor o nars.",
        "Uminom ng maintenance na gamot ng ibang tao."
      ],

      correct: 1,

      explanation:
        "Maaaring walang sintomas ang hypertension. Mahalagang maitala ang blood pressure at magpakonsulta upang malaman ang angkop na pangangalaga."
    }
  },


  // MODULE 02 - HEALTHY FILIPINO LIFESTYLE

  diabetes: {
    title: "Malusog na Pamumuhay ng Pilipino",

    description:
      "Alamin ang mga simpleng pagbabago sa pagkain at pang-araw-araw na gawain na makatutulong sa pagkontrol ng hypertension.",

    lessons: [
      {
        title: "Pagpili ng Masustansiyang Pagkaing Pilipino",

        text:
          "Hindi kailangang tuluyang iwasan ang iyong mga paboritong pagkaing Pilipino. Ang tamang dami ng pagkain at mas malusog na paraan ng pagluluto ay makatutulong sa pangangalaga ng iyong kalusugan.",

        points: [
          "Kumain ng mga gulay tulad ng pechay, malunggay, at kangkong.",
          "Pumili ng sariwang isda at iba pang masustansiyang mapagkukunan ng protina.",
          "Isama ang mga prutas sa balanseng pagkain.",
          "Mas madalas na pumili ng inihaw, nilaga, o pinasingawang pagkain.",
          "Bawasan ang pagkain ng sobrang maalat at naprosesong pagkain."
        ],

        tip:
          "Kapag nagluluto ng tinola, subukang bawasan ang asin at patis. Gumamit ng luya, bawang, at iba pang pampalasa."
      },

      {
        title: "Pagbawas ng Asin sa Pagkain",

        text:
          "Ang sodium ay isang sangkap na matatagpuan sa asin at maraming naprosesong pagkain. Ang sobrang sodium ay maaaring magpataas ng blood pressure.",

        points: [
          "Bawasan ang paggamit ng asin, patis, toyo, at bagoong.",
          "Limitahan ang pagkain ng maalat na tuyo, hotdog, at iba pang processed meat.",
          "Mag-ingat sa sobrang sodium sa instant noodles at de-latang pagkain.",
          "Basahin ang impormasyon sa pakete upang malaman ang dami ng sodium.",
          "Gumamit ng calamansi, bawang, luya, at iba pang pampalasa bilang alternatibo sa sobrang asin."
        ],

        tip:
          "Maaaring gamitin ang calamansi bilang pampalasa, ngunit hindi ito kapalit ng maintenance na gamot para sa hypertension."
      },

      {
        title: "Malusog na Pang-araw-araw na Gawain",

        text:
          "Ang maliliit ngunit tuloy-tuloy na pagbabago sa pang-araw-araw na pamumuhay ay makatutulong sa pagkontrol ng blood pressure kasama ng wastong paggamot.",

        points: [
          "Maglakad o gumawa ng pisikal na aktibidad na angkop sa iyong kalusugan.",
          "Unti-unting bumuo ng regular at ligtas na ehersisyo.",
          "Iwasan ang paninigarilyo at paggamit ng tabako.",
          "Limitahan o iwasan ang pag-inom ng alak.",
          "Matulog nang sapat at dumalo sa mga nakatakdang konsultasyon."
        ],

        tip:
          "Magtanong sa iyong doktor o nars kung anong uri at dami ng ehersisyo ang ligtas para sa iyong kondisyon."
      }
    ],

    question: {
      text:
        "Alin sa mga sumusunod ang mas magandang paraan upang mabawasan ang asin sa pagkain?",

      options: [
        "Magdagdag ng maraming patis at bagoong sa bawat pagkain.",
        "Kumain araw-araw ng instant noodles gamit ang buong seasoning packet.",
        "Maghanda ng sariwang isda at gulay na may kaunting asin."
      ],

      correct: 2,

      explanation:
        "Ang sariwang pagkain na inihanda gamit ang kaunting asin ay makatutulong upang mabawasan ang sodium na nakokonsumo."
    }
  },


  // MODULE 03 - MEDICATION SAFETY

  medication: {
    title: "Ligtas at Wastong Paggamit ng Gamot",

    description:
      "Alamin kung paano gamitin nang tama at ligtas ang iyong maintenance na gamot.",

    lessons: [
      {
        title: "Pag-unawa sa Iyong Maintenance na Gamot",

        text:
          "Ang maintenance na gamot ay tumutulong sa pagkontrol ng mga pangmatagalang kondisyon tulad ng hypertension. Mahalagang inumin ito ayon sa reseta at tagubilin ng iyong doktor.",

        points: [
          "Alamin ang pangalan ng iyong maintenance na gamot.",
          "Alamin kung kailan at paano ito dapat inumin.",
          "Sundin ang iniresetang dosis o tamang dami ng gamot.",
          "Magtanong tungkol sa mga posibleng hindi kanais-nais na epekto ng gamot.",
          "Huwag ipagamit sa ibang tao ang iyong iniresetang gamot."
        ],

        tip:
          "Magkaroon ng nakasulat na listahan ng iyong mga gamot. Dalhin ito kapag pupunta sa health center, doktor, o parmasyutiko."
      },

      {
        title: "Pag-iwas sa Maling Pag-inom ng Gamot",

        text:
          "Maaaring magkaroon ng problema kapag mali ang dami, oras, o paraan ng pag-inom ng gamot. Mahalagang maunawaan ang mga tagubilin bago ito gamitin.",

        points: [
          "Basahing mabuti ang label at tagubilin sa gamot.",
          "Tingnan ang expiration date o petsa ng pagkapaso ng gamot.",
          "Gumamit ng alarm o nakasulat na iskedyul bilang paalala.",
          "Magtanong sa doktor o parmasyutiko kung nakalimutang uminom ng gamot.",
          "Huwag basta dagdagan, bawasan, o itigil ang gamot nang walang payo ng doktor."
        ],

        tip:
          "Kapag nakalimutang uminom ng maintenance, huwag basta doblehin ang susunod na dosis. Magtanong muna kung ano ang tamang gawin."
      },

      {
        title: "Herbal na Gamot at mga Online na Pahayag",

        text:
          "Maraming produkto sa internet ang nagsasabing kaya nilang gamutin ang hypertension. Hindi lahat ng ganitong pahayag ay totoo o suportado ng sapat na ebidensiya.",

        points: [
          "Hindi ibig sabihin na ligtas ang isang produkto dahil natural o herbal ito.",
          "Maaaring magkaroon ng hindi kanais-nais na epekto kapag pinagsabay ang herbal supplement at maintenance na gamot.",
          "Ang personal na karanasan ng ibang tao ay hindi sapat na patunay na epektibo ang produkto.",
          "Kumonsulta muna sa doktor o parmasyutiko bago gumamit ng supplement.",
          "Huwag itigil ang iniresetang gamot dahil lamang sa payo mula sa social media."
        ],

        tip:
          "Suriin muna ang impormasyon tungkol sa isang produkto bago ito bilhin o gamitin. Maaaring tingnan ang mga opisyal na impormasyon at babala ng FDA Philippines."
      }
    ],

    question: {
      text:
        "Sinabihan ka ng iyong kapitbahay na itigil ang maintenance at uminom na lamang ng herbal drink. Ano ang pinakaligtas na gawin?",

      options: [
        "Itigil agad ang maintenance na gamot.",
        "Kumonsulta muna sa doktor o parmasyutiko bago gumawa ng pagbabago.",
        "Uminom ng dagdag na maintenance kasama ng herbal drink."
      ],

      correct: 1,

      explanation:
        "Maaaring magkaroon ng masamang epekto ang maling paggamit o pagsasabay ng mga gamot. Kumonsulta muna bago baguhin ang iyong paggamot."
    }
  },


  // MODULE 04 - DIGITAL HEALTH LITERACY

  literacy: {
    title: "Pag-unawa sa Impormasyong Pangkalusugan Online",

    description:
      "Matutong kumilala ng tama, mali, at mapanlinlang na impormasyong pangkalusugan sa internet.",

    lessons: [
      {
        title: "Ano ang Health Misinformation?",

        text:
          "Ang health misinformation ay mali o mapanlinlang na impormasyon tungkol sa kalusugan. Maaari itong magdulot ng maling desisyon at makasama sa kalusugan ng isang tao.",

        points: [
          "Maaaring makita ang maling impormasyon sa Facebook, Messenger, TikTok, at iba pang online platform.",
          "Hindi lahat ng mensaheng ipinapasa ng kaibigan o kamag-anak ay totoo.",
          "Hindi patunay ng katotohanan ang maraming likes, comments, at shares.",
          "Ang personal na kuwento o karanasan ay hindi katumbas ng ebidensiya mula sa siyentipikong pag-aaral.",
          "Maaaring mahikayat ang isang tao na gumamit ng hindi ligtas na produkto o paggamot dahil sa maling impormasyon."
        ],

        tip:
          "Bago maniwala o mag-share ng impormasyong pangkalusugan, suriin muna kung saan ito nanggaling."
      },

      {
        title: "Mga Palatandaan ng Mapanlinlang na Impormasyon",

        text:
          "May mga palatandaan na makatutulong upang makilala kung ang isang online na pahayag tungkol sa kalusugan ay maaaring hindi mapagkakatiwalaan.",

        points: [
          "Nangangako ng mabilis o garantisadong paggaling.",
          "Hindi malinaw kung sino ang gumawa o nagbigay ng impormasyon.",
          "Walang sapat na ebidensiya mula sa mapagkakatiwalaang pag-aaral.",
          "Pinipilit kang bumili agad ng produkto.",
          "Hinihikayat kang itigil ang maintenance na gamot nang walang payo ng doktor."
        ],

        tip:
          "Hindi ibig sabihin na totoo ang impormasyon dahil maganda ang disenyo ng advertisement o maraming taong nagsasabing gumaling sila."
      },

      {
        title: "Paano Suriin ang Impormasyon Online",

        text:
          "Mahalagang suriin muna ang impormasyong nakikita sa internet bago ito gamitin bilang basehan ng iyong mga desisyong pangkalusugan.",

        points: [
          "Alamin kung sino ang sumulat o nagbigay ng impormasyon.",
          "Tingnan kung kailan ito inilathala o huling na-update.",
          "Hanapin kung may sapat na ebidensiya o mapagkakatiwalaang pag-aaral.",
          "Ihambing ang impormasyon sa mga opisyal na sanggunian tulad ng WHO, DOH, at FDA Philippines.",
          "Kumonsulta sa doktor, nars, o parmasyutiko bago gumawa ng pagbabago sa iyong paggamot."
        ],

        tip:
          "Kapag hindi ka sigurado kung totoo ang isang health claim, huwag muna itong sundin o ipasa sa ibang tao."
      }
    ],

    question: {
      text:
        "May nakita kang Facebook post na nagsasabing kayang pagalingin ang hypertension sa loob lamang ng tatlong araw. Ano ang dapat mong unang gawin?",

      options: [
        "I-share agad dahil maraming likes ang post.",
        "Bilhin agad ang produktong ibinebenta.",
        "Suriin muna kung saan nanggaling ang impormasyon at kung may sapat na ebidensiya."
      ],

      correct: 2,

      explanation:
        "Hindi sapat ang mga pangako at personal na kuwento upang patunayang epektibo ang isang produkto. Mahalagang suriin ang ebidensiya at humingi ng propesyonal na payo."
    }
  }

};


// =========================================
// CREDIBLE HEALTH INFORMATION SOURCES
// =========================================

const moduleReferences = {

  hypertension: [
    {
      organization: "World Health Organization (WHO)",
      title: "Hypertension",
      url: "https://www.who.int/news-room/fact-sheets/detail/hypertension"
    },
    {
      organization: "American Heart Association",
      title: "High Blood Pressure Resources",
      url: "https://www.heart.org/en/health-topics/high-blood-pressure"
    }
  ],

  diabetes: [
    {
      organization: "World Health Organization (WHO)",
      title: "Hypertension: Prevention and Management",
      url: "https://www.who.int/news-room/fact-sheets/detail/hypertension"
    },
    {
      organization: "World Health Organization (WHO)",
      title: "Healthy Diet",
      url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"
    }
  ],

  medication: [
    {
      organization: "MedlinePlus",
      title: "Drug Safety",
      url: "https://medlineplus.gov/drugsafety.html"
    },
    {
      organization: "Food and Drug Administration Philippines",
      title: "Official FDA Philippines Website",
      url: "https://www.fda.gov.ph/"
    }
  ],

  literacy: [
    {
      organization: "MedlinePlus",
      title: "Evaluating Health Information",
      url: "https://medlineplus.gov/evaluatinghealthinformation.html"
    },
    {
      organization: "Department of Health Philippines",
      title: "Official DOH Website",
      url: "https://doh.gov.ph/"
    }
  ]

};
